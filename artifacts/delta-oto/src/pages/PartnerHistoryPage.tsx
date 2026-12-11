import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useLocation } from "wouter";
import { SiteHeader } from "@/components/shared/SiteHeader";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { useDocumentMeta } from "@/hooks/use-document-meta";
import { routeFor, useLang } from "@/lib/i18n";
import { PARTS_PARTNERSHIPS } from "@/lib/parts-partnerships";
import { historyProfiles } from "@/lib/partner-history";

export default function PartnerHistoryPage() {
  const [path] = useLocation();
  const lang = useLang(), tr = lang === "tr";
  const id = path.replace(/\/+$/, "").endsWith("/opar") ? "opar" : "distrigo";
  const brand = PARTS_PARTNERSHIPS.find(b => b.id === id)!;
  const profile = historyProfiles[id];
  const back = routeFor("partners",lang) + "#orijinal-parca";
  useDocumentMeta(brand.name + " | " + brand.identity[lang] + " | Delta Oto Aksamı", profile.intro[lang]);
  return <><SiteHeader/><main className="bg-white text-slate-900">
    <section className="border-b border-slate-200 bg-[#f5f7fb]">
      <div className="mx-auto max-w-7xl px-6 pb-12 pt-6 md:px-8 md:pb-16 md:pt-8">
        <nav aria-label={tr ? "Sayfa yolu" : "Breadcrumb"} className="mb-8 flex items-center gap-2 text-sm text-slate-600">
          <a href={back} className="inline-flex items-center gap-2 hover:text-[#1b3a8f]"><ArrowLeft size={15} aria-hidden="true"/>{tr?"İş Ortaklarımız":"Partners"}</a>
          <span aria-hidden="true">/</span><span aria-current="page" className="font-semibold text-slate-900">{brand.name}</span>
        </nav>
        <div className="grid items-center gap-7 md:grid-cols-[1.5fr_1fr] md:gap-16">
          <div><p className="mb-3 text-xs font-bold uppercase tracking-[.18em] text-[#1b3a8f]">{tr?"Bölgesel Parça Dağıtımı":"Regional Parts Distribution"}</p>
            <h1 className="text-4xl font-black leading-none tracking-tight md:text-6xl">{brand.name}</h1>
            <p className="mb-4 mt-3 text-lg font-semibold text-slate-800 md:text-2xl">{brand.identity[lang]}</p>
            <p className="max-w-2xl leading-relaxed text-slate-600">{profile.intro[lang]}</p>
          </div>
          <div className="grid min-h-28 place-items-center rounded-2xl border border-slate-200 bg-white p-7 md:min-h-48">
            <img src={brand.logo} alt={brand.name} className="h-auto max-h-12 w-auto max-w-[78%] object-contain md:max-h-16"/>
          </div>
        </div>
      </div>
    </section>
    <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-[1.45fr_1fr] md:items-start md:gap-14 md:px-8 md:py-16">
      <section aria-labelledby="history-title">
        <h2 id="history-title" className="mb-8 text-2xl font-black tracking-tight md:text-3xl">{tr?"Geçmişten bugüne "+brand.name:brand.name+" through the years"}</h2>
        <ol>{profile.events.map((e,i)=><li key={e.year} className="grid grid-cols-[4rem_1fr] gap-3 sm:grid-cols-[5.25rem_1fr]">
          <span className="pt-0.5 text-base font-bold tabular-nums text-[#1b3a8f]">{e.year==="today"?(tr?"Bugün":"Today"):e.year}</span>
          <div className={"relative pl-5 "+(i===profile.events.length-1?"":"border-l border-slate-200 pb-7")}>
            <span aria-hidden="true" className="absolute -left-[4px] top-2 size-2 rounded-full bg-[#1b3a8f]"/>
            <h3 className="text-base font-bold sm:text-lg">{e.title[lang]}</h3><p className="mt-1.5 text-sm leading-relaxed text-slate-600">{e.body[lang]}</p>
          </div>
        </li>)}</ol>
        <div className="mt-8 border-t border-slate-200 pt-4"><h3 className="text-sm font-semibold">{tr?"Kurumsal kaynaklar":"Corporate sources"}</h3>
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#1b3a8f]">{profile.events.filter((e,i,a)=>a.findIndex(x=>x.source===e.source)===i).map(e=><li key={e.source}><a className="inline-flex items-center gap-1 underline decoration-slate-300 underline-offset-4 hover:decoration-current" target="_blank" rel="noopener noreferrer" href={e.source}>
            {id==="opar"?(e.year==="today"?(tr?"OPAR ürün grupları":"OPAR product range"):(tr?"OPAR tarihçesi":"OPAR history")):(e.year==="today"?"DISTRIGO Türkiye":"Stellantis · "+e.year)}<ArrowUpRight size={13} aria-hidden="true"/></a></li>)}</ul>
        </div>
      </section>
      <aside className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <img src={brand.photo} alt={brand.alt[lang]} className="aspect-[2.1] w-full object-cover" />
        <div className="p-5 md:p-7"><p className="mb-2 text-xs font-bold uppercase tracking-[.15em] text-[#1b3a8f]">{tr?"İzmir Dağıtım Merkezi":"İzmir Distribution Center"}</p>
          <h2 className="mb-3 text-xl font-black tracking-tight md:text-2xl">{tr?"Ege’de Delta":"Delta in the Aegean"}</h2>
          <p className="text-sm leading-relaxed text-slate-600">{brand.detail[lang]}</p>
          <a href={routeFor("contact",lang)+"#izmir-dagitim-merkezi"} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-md bg-[#1b3a8f] px-4 text-sm font-semibold text-white hover:bg-[#12285f]">{tr?"İzmir ekibine ulaşın":"Contact our İzmir team"}<ArrowRight size={15} aria-hidden="true"/></a>
          <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-slate-200 pt-4">{[{label:tr?"Markanın web sitesi":"Brand website",url:profile.website},...profile.links].map(l=><a key={l.url} href={l.url} className="inline-flex items-center gap-1 text-sm font-medium text-[#1b3a8f] hover:underline" target="_blank" rel="noopener noreferrer">{l.label}<ArrowUpRight size={14} aria-hidden="true"/></a>)}</div>
        </div>
      </aside>
    </div>
  </main><SiteFooter/></>;
}
