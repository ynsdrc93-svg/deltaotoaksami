import { useEffect, useState, type FormEvent } from "react";
import { mediaApi, type MediaAsset, type MediaPost } from "@/lib/media";
import { gundemDetailRoute } from "@/lib/i18n";

const field = "block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900";
const action = "rounded-md bg-[#1B3A8F] px-4 py-2 font-semibold text-white disabled:opacity-50";
const secondary = "rounded-md border border-slate-300 px-4 py-2 font-semibold disabled:opacity-50";
const languages = ["tr", "en"] as const;

class MediaRequestError extends Error {
  constructor(message: string, readonly status: number) { super(message); }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${mediaApi}/admin${path}`, { ...init, credentials: "same-origin" });
  if (!response.ok) {
    const data = await response.json().catch(() => null);
    throw new MediaRequestError(data?.error ?? "İşlem tamamlanamadı.", response.status);
  }
  return response.status === 204 ? undefined as T : response.json();
}

function json(method: string, body: unknown): RequestInit {
  return { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) };
}

export default function MediaAdminPage() {
  const [posts, setPosts] = useState<MediaPost[] | null>(null);
  const [selected, setSelected] = useState<MediaPost>();
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(false);
  const [available, setAvailable] = useState(true);
  const [assetsReady, setAssetsReady] = useState(false);
  const slug = selected?.slug;

  function report(error: unknown) {
    if (error instanceof MediaRequestError && error.status === 401) setPosts(null);
    setMessage(error instanceof Error ? error.message : "İşlem tamamlanamadı.");
  }

  useEffect(() => {
    const controller = new AbortController();
    request<MediaPost[]>("/posts", { signal: controller.signal })
      .then(setPosts)
      .catch(error => {
        if (controller.signal.aborted) return;
        if (!(error instanceof MediaRequestError && error.status === 401)) {
          setAvailable(false);
          report(error);
        }
      })
      .finally(() => { if (!controller.signal.aborted) setReady(true); });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    setAssets([]);
    setAssetsReady(false);
    if (!slug || !posts) return;
    const controller = new AbortController();
    request<MediaAsset[]>(`/posts/${slug}/assets`, { signal: controller.signal })
      .then(items => { if (!controller.signal.aborted) { setAssets(items); setAssetsReady(true); } })
      .catch(error => { if (!controller.signal.aborted) report(error); });
    return () => controller.abort();
  // The slug changes when selecting or creating a post, independently of edits.
  }, [slug, Boolean(posts)]);

  async function perform(task: () => Promise<void>) {
    setBusy(true);
    setMessage("");
    try { await task(); } catch (error) { report(error); }
    finally { setBusy(false); }
  }

  function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    void perform(async () => {
      await request("/login", json("POST", { password: form.get("password") }));
      setPosts(await request<MediaPost[]>("/posts"));
      setSelected(undefined);
    });
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const target = event.nativeEvent as SubmitEvent;
    const form = new FormData(event.currentTarget);
    const urlSlug = String(form.get("slug")).trim();
    const localized = (key: string) => ({ tr: form.get(`${key}-tr`), en: form.get(`${key}-en`) });
    const published = (target.submitter as HTMLButtonElement | null)?.value === "publish";
    void perform(async () => {
      const post = await request<MediaPost>(`/posts/${encodeURIComponent(urlSlug)}`, json("PUT", {
        title: localized("title"), summary: localized("summary"), body: localized("body"), published, create: !selected,
      }));
      setPosts(previous => [post, ...(previous ?? []).filter(item => item.slug !== post.slug)]);
      setSelected(post);
      setMessage(published ? "İçerik yayımlandı." : "Taslak kaydedildi.");
    });
  }

  function upload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const element = event.currentTarget;
    const form = new FormData(element);
    const file = form.get("file");
    if (!slug || !(file instanceof File) || !file.size) return;
    const limit = file.type.startsWith("video/") ? 40 : 8;
    if (file.size > limit * 1024 ** 2) { setMessage(`Dosya sınırı ${limit} MB.`); return; }
    void perform(async () => {
      const asset = await request<MediaAsset>(`/posts/${slug}/assets`, {
        method: "POST", body: file,
        headers: {
          "Content-Type": file.type || "application/octet-stream",
          "X-Media-Alt-Tr": encodeURIComponent(String(form.get("alt-tr"))),
          "X-Media-Alt-En": encodeURIComponent(String(form.get("alt-en"))),
        },
      });
      setAssets(previous => [...previous, asset]);
      element.reset();
      setMessage("Dosya eklendi.");
    });
  }

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10 text-slate-900">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-3xl font-bold">Medya yönetimi</h1>
          {posts && <button className={secondary} disabled={busy} onClick={() => perform(async () => {
            await request("/logout", { method: "POST" });
            setPosts(null);
            setSelected(undefined);
          })}>Oturumu kapat</button>}
        </header>
        {message && <p role="status" className="mb-5 rounded-lg bg-blue-50 p-3 text-sm text-blue-900">{message}</p>}
        {!ready && <p role="status">Yükleniyor…</p>}
        {ready && available && !posts && (
          <form onSubmit={login} className="max-w-sm space-y-4 rounded-xl border bg-white p-6">
            <label className="block space-y-1">Yönetici parolası
              <input name="password" type="password" autoComplete="current-password" required className={field} />
            </label>
            <button className={action} disabled={busy}>Giriş yap</button>
          </form>
        )}
        {posts && (
          <div className="grid gap-5 md:grid-cols-[15rem_1fr]">
            <aside className="space-y-3">
              <button className={secondary} disabled={busy} onClick={() => setSelected(undefined)}>Yeni içerik</button>
              <ul className="space-y-2">
                {posts.map(post => <li key={post.slug}>
                  <button type="button" disabled={busy} aria-pressed={slug === post.slug}
                    className="w-full rounded-md border bg-white p-3 text-left aria-pressed:border-blue-700" onClick={() => setSelected(post)}>
                    <span className="block font-semibold">{post.content.title.tr}</span>
                    <span className="text-sm text-slate-600">{post.publishedAt ? "Yayında" : "Taslak"}</span>
                  </button>
                </li>)}
              </ul>
            </aside>
            <section className="space-y-6 rounded-xl border bg-white p-5">
              <form key={selected?.updatedAt ?? "new"} onSubmit={save} className="space-y-4">
                <label className="block space-y-1">Sayfa adresi
                  <input required name="slug" className={field} placeholder="izmir-depo-ziyareti" pattern="[a-z0-9]+(-[a-z0-9]+)*"
                    maxLength={100} readOnly={!!selected} defaultValue={slug} />
                </label>
                {languages.map(lang => (
                  <fieldset key={lang} className="space-y-3 rounded-lg border p-4">
                    <legend className="px-2 font-semibold">{lang === "tr" ? "Türkçe" : "İngilizce"}</legend>
                    <label className="block space-y-1">Başlık
                      <input required name={`title-${lang}`} maxLength={160} defaultValue={selected?.content.title[lang]} className={field} />
                    </label>
                    <label className="block space-y-1">Özet
                      <textarea required name={`summary-${lang}`} maxLength={400} defaultValue={selected?.content.summary[lang]} className={field} rows={2} />
                    </label>
                    <label className="block space-y-1">Haber metni
                      <textarea required name={`body-${lang}`} maxLength={12000} defaultValue={selected?.content.body[lang]} className={field} rows={6} />
                    </label>
                  </fieldset>
                ))}
                <div className="flex flex-wrap items-center gap-3">
                  <button type="submit" value="draft" className={secondary} disabled={busy}>{selected?.publishedAt ? "Yayından kaldır ve taslak kaydet" : "Taslak kaydet"}</button>
                  <button type="submit" value="publish" className={action} disabled={busy}>{selected?.publishedAt ? "Yayını güncelle" : "Yayımla"}</button>
                  {selected?.publishedAt && <a className="underline" href={gundemDetailRoute(selected.slug, "tr")}>Haberi aç</a>}
                </div>
              </form>
              <section className="space-y-4 border-t pt-5">
                <h2 className="text-lg font-bold">Fotoğraf ve video</h2>
                {!slug && <p className="text-sm text-slate-600">Dosya eklemek için önce içeriği kaydedin.</p>}
                {slug && (
                  <>
                    <ul className="space-y-2">
                      {assets.map(asset => <li key={asset.id} className="flex items-center justify-between gap-3 text-sm">
                        <span>{asset.altTr} <span className="text-slate-500">· {asset.mime.startsWith("video/") ? "Video" : "Fotoğraf"}</span></span>
                        <button type="button" className="text-red-700 underline" disabled={busy} onClick={() => {
                          if (!window.confirm("Dosya bu içerikten kaldırılsın mı?")) return;
                          void perform(async () => {
                            await request(`/assets/${asset.id}`, { method: "DELETE" });
                            setAssets(previous => previous.filter(item => item.id !== asset.id));
                            setMessage("Dosya kaldırıldı.");
                          });
                        }}>Kaldır</button>
                      </li>)}
                    </ul>
                    <form onSubmit={upload} className="space-y-3">
                      <p className="text-sm text-slate-600">JPEG, PNG veya WebP en fazla 8 MB. MP4 veya WebM en fazla 40 MB.</p>
                      <label className="block space-y-1">Dosya
                        <input className={field} type="file" name="file" accept="image/jpeg,image/png,image/webp,video/mp4,video/webm" required />
                      </label>
                      {languages.map(lang => <label key={lang} className="block space-y-1">{lang === "tr" ? "Türkçe açıklama" : "İngilizce açıklama"}
                        <input className={field} name={`alt-${lang}`} required maxLength={160} />
                      </label>)}
                      <button className={secondary} disabled={busy || !assetsReady}>Dosyayı ekle</button>
                    </form>
                  </>
                )}
              </section>
            </section>
          </div>
        )}
      </div>
    </main>
  );
}
