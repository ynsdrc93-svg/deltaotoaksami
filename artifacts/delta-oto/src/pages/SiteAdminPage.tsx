import { useEffect, useState, type FormEvent } from "react";
import { Link } from "wouter";
import { request, json, MediaRequestError } from "@/lib/admin-api";
import { addedCopy, fieldsFor, type CopyField, type Overrides } from "@/lib/site-content";
import { editorSections, fieldLabel } from "@/lib/site-editor-sections";

type Section = (typeof editorSections)[number];
type RecordData = { defaults?: unknown; draft: Overrides; published: Overrides; revision: number };
const fieldClass = "block w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900";
const button = "rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold disabled:opacity-50";
const primary = "rounded-md bg-[#1B3A8F] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50";

function Editor({ section, onDirty }: { section: Section; onDirty: (value: boolean) => void }) {
  const [fields, setFields] = useState<CopyField[]>([]);
  const [record, setRecord] = useState<RecordData>();
  const [changes, setChanges] = useState<Overrides>({});
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("all");
  const [busy, setBusy] = useState(false);
  const path = `/site/${section.id}`;
  const dirty = JSON.stringify(changes) !== JSON.stringify(record?.draft ?? {});
  const [newId, setNewId] = useState("");
  const newRecords = "template" in section ? addedCopy(changes, section.template) : {};
  const addedFields = "template" in section ? fieldsFor({
    new: Object.fromEntries(Object.keys(newRecords).map(id => [id, section.template])),
  }) : [];
  const formFields = [...addedFields, ...fields];
  const matches = formFields.filter(f => {
    const parts = f.path.split(".");
    return (language === "all" || parts.includes(language) || !parts.some(part => part === "tr" || part === "en")) &&
      `${fieldLabel(f.path)} ${f.original} ${changes[f.path] ?? ""}`.toLocaleLowerCase("tr").includes(search.toLocaleLowerCase("tr").trim());
  });

  useEffect(() => {
    const abort = new AbortController();
    Promise.all([section.load(), request<RecordData>(path, { signal: abort.signal })])
      .then(([defaults, value]) => {
        if (abort.signal.aborted) return;
        setFields(fieldsFor(value.defaults ?? defaults));
        setRecord(value);
        setChanges(value.draft);
      }).catch(error => { if (!abort.signal.aborted) setMessage(error.message); });
    return () => abort.abort();
  }, [path, section]);

  useEffect(() => {
    onDirty(dirty);
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => { window.removeEventListener("beforeunload", warn); onDirty(false); };
  }, [dirty, onDirty]);

  function edit(field: CopyField, value: string | boolean) {
    setChanges(previous => {
      const next = { ...previous };
      if (value === field.original) delete next[field.path];
      else next[field.path] = value;
      return next;
    });
  }

  function addRecord(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const id = newId.trim();
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || formFields.some(field =>
      field.path.startsWith(`${id}.`) || field.path.startsWith(`new.${id}.`))) {
      setMessage("Benzersiz bir adres adı girin. Küçük harf, rakam ve kısa çizgi kullanın.");
      return;
    }
    setChanges(previous => ({ ...previous, [`new.${id}.record`]: true }));
    setSearch(id.replace(/-/g, " "));
    setLanguage("all");
    setNewId("");
    setMessage("");
  }

  async function upload(field: CopyField, file: File) {
    setBusy(true);
    setMessage("");
    try {
      if (file.size > 8 * 1024 ** 2) throw new Error("Görsel sınırı 8 MB.");
      const { url } = await request<{ url: string }>("/images", { method: "POST", body: file, headers: { "Content-Type": file.type } });
      edit(field, url);
      setMessage("Görsel eklendi. Değişikliği kaydedebilir veya yayımlayabilirsiniz.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Görsel yüklenemedi.");
    } finally {
      setBusy(false);
    }
  }

  async function save(publish: boolean) {
    if (!record) return;
    setBusy(true);
    setMessage("");
    try {
      const next = await request<RecordData>(path, json("PUT", { draft: changes, revision: record.revision, publish }));
      setRecord(next);
      setChanges(next.draft);
      setMessage(publish ? "Değişiklikler yayımlandı." : "Taslak kaydedildi.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "İşlem tamamlanamadı.");
    } finally {
      setBusy(false);
    }
  }

  return <section className="min-w-0 rounded-xl border bg-white p-5">
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-2xl font-bold">{section.label}</h2>
      {"path" in section && <a className="text-sm text-blue-800 underline" href={section.path} target="_blank" rel="noreferrer">Yayındaki sayfayı aç</a>}
    </div>
    {"hint" in section && <p className="mb-4 text-sm text-slate-600">{section.hint}</p>}
    {message && <p role="status" className="mb-3 rounded-md bg-blue-50 p-3 text-sm text-blue-900">{message}</p>}
    {!record && !message && <p role="status">Yükleniyor…</p>}
    {record && <>
      <div className="mb-5 flex flex-wrap gap-2 border-b pb-4">
        <button type="button" className={button} disabled={busy || !dirty} onClick={() => void save(false)}>Taslak kaydet</button>
        <button type="button" className={primary} disabled={busy || JSON.stringify(changes) === JSON.stringify(record.published)} onClick={() => void save(true)}>Yayımla</button>
        <button type="button" className={button} disabled={busy || !Object.keys(changes).length} onClick={() => setChanges({})}>Varsayılanları yükle</button>
      </div>
      {"template" in section && <form onSubmit={addRecord} className="mb-4 flex flex-wrap items-end gap-2">
        <label className="block text-sm font-semibold">Yeni kayıt adres adı
          <input className={fieldClass} name="recordId" required value={newId} onChange={event => setNewId(event.target.value)}
            placeholder="ornek-kayit" maxLength={60} />
        </label>
        <button className={button} disabled={busy}>Yeni kayıt aç</button>
      </form>}
      <div className="mb-4 grid gap-3 sm:grid-cols-[1fr_9rem]">
        <input aria-label="Alanlarda ara" className={fieldClass} type="search" value={search} onChange={event => setSearch(event.target.value)} placeholder="Alanlarda ara" />
        <select aria-label="İçerik dili" className={fieldClass} value={language} onChange={event => setLanguage(event.target.value)}>
          <option value="all">Tüm diller</option><option value="tr">Türkçe</option><option value="en">İngilizce</option>
        </select>
      </div>
      <p className="mb-4 text-sm text-slate-600">{matches.length} alan</p>
      <div className="grid gap-4">
        {matches.map(field => {
          const label = fieldLabel(field.path);
          const value = changes[field.path] ?? field.original;
          const id = `site-field-${field.path}`;
          return <div key={field.path} className="space-y-2">
            <label htmlFor={id} className="block text-sm font-semibold">{label}</label>
            {typeof value === "boolean" ? <>
              <input id={id} className="ml-2" type="checkbox" checked={value} disabled={busy} onChange={event => edit(field, event.target.checked)} />
            </> : <textarea id={id} className={fieldClass} maxLength={12000} rows={String(value).length > 110 ? 4 : 2}
              value={String(value)} disabled={busy} onChange={event => edit(field, event.target.value)} />}
          {typeof value === "string" && (/(?:image|logoUrl|photoUrl)$/i.test(field.path) || /^\/images\//.test(String(field.original))) &&
            <label className="inline-flex flex-wrap items-center gap-2 text-sm text-slate-700">
              <span>{label} için görsel yükle</span>
              <input type="file" accept="image/jpeg,image/png,image/webp" disabled={busy} onChange={event => {
                const file = event.currentTarget.files?.[0];
                event.currentTarget.value = "";
                if (file) void upload(field, file);
              }} />
            </label>}
          </div>;
        })}
      </div>
    </>}
  </section>;
}

export default function SiteAdminPage() {
  const [dirty, setDirty] = useState(false);
  const mayLeave = () => !dirty || window.confirm("Kaydedilmemiş değişiklikler var. Bu bölümden çıkılsın mı?");
  const [loggedIn, setLoggedIn] = useState<boolean>();
  const [section, setSection] = useState<Section>(editorSections[0]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const abort = new AbortController();
    request("/session", { signal: abort.signal }).then(() => setLoggedIn(true)).catch(error => {
      if (abort.signal.aborted) return;
      setLoggedIn(false);
      if (!(error instanceof MediaRequestError && error.status === 401)) setMessage(error.message);
    });
    return () => abort.abort();
  }, []);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setBusy(true);
    setMessage("");
    try {
      await request("/login", json("POST", { password: data.get("password") }));
      setLoggedIn(true);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Giriş yapılamadı.");
    } finally { setBusy(false); }
  }

  return <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900">
    <div className="mx-auto max-w-6xl">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">Delta Oto Aksamı Yönetim Paneli</h1>
        {loggedIn && <button className={button} onClick={async () => {
          if (!mayLeave()) return;
          try { await request("/logout", { method: "POST" }); setLoggedIn(false); }
          catch (error) { setMessage(error instanceof Error ? error.message : "Oturum kapatılamadı."); }
        }}>Oturumu kapat</button>}
      </header>
      {message && <p role="status" className="mb-4 rounded-lg bg-blue-50 p-3">{message}</p>}
      {loggedIn === undefined && <p role="status">Yükleniyor…</p>}
      {loggedIn === false && <form onSubmit={login} className="max-w-sm space-y-4 rounded-xl border bg-white p-6">
        <label className="block space-y-1">Yönetici parolası
          <input name="password" type="password" required autoComplete="current-password" className={fieldClass} />
        </label>
        <button className={primary} disabled={busy}>Giriş yap</button>
      </form>}
      {loggedIn && <div className="grid items-start gap-4 md:grid-cols-[15rem_minmax(0,1fr)]">
        <nav aria-label="Yönetim bölümleri" className="grid gap-1 rounded-xl border bg-white p-2">
          <Link href="/yonetim/medya" onClick={event => { if (!mayLeave()) event.preventDefault(); }} className="rounded-md border-b px-3 py-2 text-sm font-bold text-[#1B3A8F]">Haberler ve Medya Dosyaları</Link>
          {editorSections.map(item => <button key={item.id} type="button" onClick={() => { if (section.id !== item.id && mayLeave()) setSection(item); }}
            className="rounded-md px-3 py-2 text-left text-sm aria-pressed:bg-blue-50 aria-pressed:font-bold"
            aria-pressed={section.id === item.id}>{item.label}</button>)}
        </nav>
        <Editor key={section.id} section={section} onDirty={setDirty} />
      </div>}
    </div>
  </main>;
}
