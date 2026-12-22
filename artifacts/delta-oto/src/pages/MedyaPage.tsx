import { NewsCover } from "@/components/NewsMedia";
import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { SiteHeader } from "@/components/shared/SiteHeader";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { useDocumentMeta } from "@/hooks/use-document-meta";
import { AGENDA_ITEMS, newestFirst } from "@/lib/agenda";
import { gundemDetailRoute, useLang } from "@/lib/i18n";

export function MedyaPage() {
  const lang = useLang();
  const tr = lang === "tr";
  const title = tr ? "Haberler" : "News";
  const description = tr
    ? "Yeni iş birliklerimiz, yatırımlarımız ve katıldığımız sektör buluşmaları."
    : "Updates on our partnerships, investments and industry events.";
  useDocumentMeta(`${title} | Delta Oto Aksamı`, description);

  return (
    <div className="do-site min-h-screen bg-white">
      <SiteHeader />
      <main>
        <header className="inner-cover cover-news">
        <div className="cover-media">
          <svg width="0" height="0" aria-hidden="true"><defs><filter id="news-detail" colorInterpolationFilters="sRGB"><feConvolveMatrix order="3" kernelMatrix="0 -1 0 -1 12 -1 0 -1 0" divisor="8" preserveAlpha="true" /></filter></defs></svg>
          <img src="/images/delta-ekip-0398.webp" alt="" fetchPriority="high" onError={event => {event.currentTarget.hidden=true}} />
          <img src="/images/delta-satis-toplantisi.webp" alt="" onError={event => {event.currentTarget.hidden=true}} />
        </div>
        <div className="cover-copy">
            <div className="flex items-center gap-3 mb-5 lg:mb-7">
              <div className="w-8 h-[2px] bg-[#4d74d6]" />
              <span className="text-xs font-bold uppercase tracking-[0.3em]">{tr ? "HABERLER" : "NEWS"}</span>
            </div>
            <h1><span>{tr ? "DELTA’DAN" : "DELTA"}</span><br />
              <span>{tr ? "GELİŞMELER" : "UPDATES"}</span></h1>
          </div>
        </header>
        <div className="mx-auto max-w-6xl px-6 py-12">
          <ul className="divide-y divide-slate-200 border-y border-slate-200">
            {newestFirst(AGENDA_ITEMS).map(item => (
              <li key={item.slug}>
                <Link href={gundemDetailRoute(item.slug, lang)} className="group flex items-start justify-between gap-5 py-6 focus-visible:outline-[#1B3A8F]">
                  <NewsCover media={item.media} />
                  <div className="min-w-0 flex-1">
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
