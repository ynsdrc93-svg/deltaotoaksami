import { useEffect, useState } from "react";
import { mediaApi, toAgenda, type MediaSummary } from "@/lib/media";
import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { SiteHeader } from "@/components/shared/SiteHeader";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { useDocumentMeta } from "@/hooks/use-document-meta";
import { AGENDA_ITEMS } from "@/lib/agenda";
import { gundemDetailRoute, useLang } from "@/lib/i18n";

export function MedyaPage() {
  const lang = useLang();
  const tr = lang === "tr";
  const [published, setPublished] = useState<MediaSummary[]>([]);
  useEffect(() => {
    const controller = new AbortController();
    fetch(`${mediaApi}/posts`, { signal: controller.signal })
      .then(response => response.ok ? response.json() : [])
      .then(items => { if (Array.isArray(items)) setPublished(items); })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  const title = tr ? "Medya ve Bizden Haberler" : "Media and News";
  const description = tr
    ? "Delta Oto Aksamı’ndan şirket haberleri ve operasyonel gelişmeler."
    : "Company news and operational updates from Delta Oto Aksamı.";
  useDocumentMeta(`${title} | Delta Oto Aksamı`, description);

  return (
    <div className="do-site min-h-screen bg-white">
      <SiteHeader />
      <main>
        <header className="bg-[#111e39] text-white">
          <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
            <h1 className="text-4xl font-black tracking-tight md:text-6xl">{title}</h1>
            <p className="mt-4 text-slate-200">{description}</p>
          </div>
        </header>
        <div className="mx-auto max-w-6xl px-6 py-12">
          <ul className="divide-y divide-slate-200 border-y border-slate-200">
            {[...published.map(toAgenda), ...AGENDA_ITEMS].map(item => (
              <li key={item.slug}>
                <Link href={gundemDetailRoute(item.slug, lang)} className="group flex items-start justify-between gap-5 py-6 focus-visible:outline-[#1B3A8F]">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#1B3A8F]">{item.date[lang]} · {item.category[lang]}</p>
                    <h2 className="mt-2 text-xl font-bold text-slate-900 group-hover:text-[#1B3A8F] md:text-2xl">{item.title[lang]}</h2>
                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">{item.summary[lang]}</p>
                  </div>
                  <ArrowUpRight aria-hidden="true" className="mt-2 size-5 shrink-0 text-[#1B3A8F]" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
