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
          <img src="/images/delta-satis-toplantisi.webp" alt="" fetchPriority="high" onError={event => {
            const el = event.currentTarget;
            if (!el.src.endsWith("/images/delta-oto-hero-facility.webp")) el.src = "/images/delta-oto-hero-facility.webp";
          }} />
        </div>
        <div className="cover-copy">
            <div className="flex items-center gap-3 mb-5 lg:mb-7">
              <div className="w-8 h-[2px] bg-[#4d74d6]" />
              <span className="text-xs font-bold uppercase tracking-[0.3em]">Delta Oto Aksamı</span>
            </div>
            <h1><span>{tr ? "HABERLER VE" : "NEWS AND"}</span><br />
              <span>{tr ? "DUYURULAR" : "ANNOUNCEMENTS"}</span></h1>
            <p className="mt-4 text-slate-200">{description}</p>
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
