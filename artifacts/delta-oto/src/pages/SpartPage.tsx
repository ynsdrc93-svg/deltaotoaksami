import { useVisuals } from "@/lib/site-settings";
import { useSiteCopy } from "@/lib/site-content";
import { useCompany, } from "@/lib/site-settings";
import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { SiteHeader } from "@/components/shared/SiteHeader";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { useDocumentMeta } from "@/hooks/use-document-meta";
import { routeFor, useLang } from "@/lib/i18n";

const brandUrl = "https://spartauto.replit.app";
const images = "/images/spart";
const families = [
  {
    tr: "Fren ve yürüyen aksam",
    en: "Brakes and chassis",
    groups: [
      { slug: "fren-sistemi", tr: "Fren Sistemi", en: "Brake System" },
      { slug: "suspansiyon", tr: "Süspansiyon", en: "Suspension" },
      { slug: "on-takim", tr: "Ön Takım", en: "Front Axle Components" },
      { slug: "direksiyon", tr: "Direksiyon", en: "Steering" },
      { slug: "rulman", tr: "Rulman", en: "Bearings" },
    ],
  },
  {
    tr: "Motor ve bakım",
    en: "Engine and maintenance",
    groups: [
      { slug: "madeni-yag-ve-katkilar", tr: "Madeni Yağ ve Katkılar", en: "Lubricants and Additives" },
      { slug: "filtre", tr: "Filtre", en: "Filters" },
      { slug: "contalar-ve-keceler", tr: "Contalar ve Keçeler", en: "Gaskets and Seals" },
      { slug: "sogutma-sistemi", tr: "Soğutma Sistemi", en: "Cooling System" },
      { slug: "yakit-sistemi", tr: "Yakıt Sistemi", en: "Fuel System" },
    ],
  },
  {
    tr: "Güç aktarma",
    en: "Drivetrain",
    groups: [
      { slug: "debriyaj", tr: "Debriyaj", en: "Clutch" },
      { slug: "aks-ve-aksami", tr: "Aks ve Aksamı", en: "Axles and Components" },
    ],
  },
  {
    tr: "Elektrik sistemi",
    en: "Electrical system",
    groups: [{ slug: "elektrik", tr: "Elektrik", en: "Electrical Components" }],
  },
];

export const spartDefaults = { siteUrl: brandUrl, productFamilies: families, text: {
  intro: { tr: "SPART, Delta Oto Aksamı’nın otomotiv yedek parça markasıdır.", en: "SPART is Delta Oto Aksamı’s automotive replacement parts brand." },
  heroTitle: { tr: "Her parçada", en: "Every part." },
  heroBody: { tr: "Bakım ve onarım için yedek parça gruplarını keşfedin.", en: "Explore replacement parts for maintenance and repair." },
  explore: { tr: "Ürünleri inceleyin", en: "Explore products" },
  heroAlt: { tr: "SPART disk fren balatası ve yağ filtresi ambalajları", en: "SPART brake pad and oil filter packaging" },
  productTitle: { tr: "Ürün grupları", en: "Product groups" },
  productIntro: { tr: "13 ürün grubu, araçtaki sisteme göre 4 ailede.", en: "13 product groups across four vehicle systems." },
  catalog: { tr: "SPART ürün kataloğu", en: "SPART product catalog" },
  illustration: { tr: "Görseller ürün gruplarını temsilen hazırlanmıştır.", en: "Images are illustrative representations of product groups." },
  filtersAlt: { tr: "SPART hava, kabin, yakıt ve yağ filtresi ambalajları", en: "SPART air, cabin, fuel and oil filter packaging" },
  salesTitle: { tr: "Ürün ve satış soruları", en: "Product and sales inquiries" },
  salesBody: { tr: "Doğru parçayı bulmak için araç marka, model, yıl ve motor kodunu, varsa şasi ya da OE numarasını paylaşın.", en: "To find the right part, provide the vehicle make, model, year and engine code, plus the VIN or OE number if available." },
  contact: { tr: "Delta Oto Aksamı İletişim", en: "Contact Delta Oto Aksamı" },
} };

export function SpartPage() {
  const lang = useLang();
  const visuals = useVisuals();
  const company = useCompany();
  const tr = lang === "tr";
  const { text, productFamilies, siteUrl } = useSiteCopy("spart", spartDefaults);
  const intro = text.intro[lang];
  useDocumentMeta("SPART — Original Replacement | Delta Oto Aksamı", intro);

  return (
    <div className="do-site min-h-screen bg-white text-slate-900">
      <SiteHeader />
      <main>
        <section className="bg-[#10192e] text-white">
          <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
            <div className="px-6 py-12 sm:px-10 lg:self-center lg:py-16">
              <img src={visuals.spartLogo} alt="SPART — Original Replacement" className="mb-8 w-36 sm:w-44" />
              <h1 className="text-5xl font-black leading-none tracking-tight sm:text-6xl">
                {text.heroTitle[lang]}<br /><span className="text-[#ffd016]">SPART.</span>
              </h1>
              <p className="mt-6 max-w-md leading-relaxed text-slate-200">{intro} {text.heroBody[lang]}</p>
              <a href="#spart-urunler" className="mt-7 inline-flex items-center gap-2 bg-[#ffd016] px-5 py-3 text-sm font-bold text-[#10192e] hover:bg-[#ffe077]">
                {text.explore[lang]} <ArrowUpRight size={16} />
              </a>
            </div>
            <img src={visuals.spartHero}
              alt={text.heroAlt[lang]}
              className="aspect-[3/2] w-full object-cover lg:h-full lg:min-h-[400px]" fetchPriority="high" />
          </div>
        </section>
        <section id="spart-urunler" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-14 sm:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-black tracking-tight">{text.productTitle[lang]}</h2>
              <p className="mt-2 text-slate-600">{text.productIntro[lang]}</p>
            </div>
            <a href={`${brandUrl}/urunler`} className="inline-flex items-center gap-2 text-sm font-bold underline decoration-[#ffd016] decoration-2 underline-offset-4">
              {text.catalog[lang]} <ArrowUpRight size={16} />
            </a>
          </div>
          {productFamilies.map(family => (
            <section key={family.en} className="mt-8 border-t border-slate-200 pt-5">
              <h3 className="mb-4 text-lg font-bold">{family[lang]}</h3>
              <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
                {family.groups.map(({ slug, tr: nameTr, en: nameEn }) => (
                  <li key={slug}>
                    <a href={`${brandUrl}/urunler/${slug}`} className="group block overflow-hidden rounded-lg border border-slate-200 bg-white hover:border-[#b28e00] focus-visible:outline-2">
                      <img src={`${images}/cat-${slug}.webp`} alt="" loading="lazy" className="aspect-[3/2] w-full object-cover" />
                      <div className="flex items-center justify-between gap-2 px-3 py-3 text-sm font-semibold">
                        {tr ? nameTr : nameEn}<ArrowUpRight size={15} className="shrink-0" />
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <p className="mt-5 text-sm text-slate-600">{text.illustration[lang]}</p>
        </section>
        <section className="bg-[#f4f5f7]">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-12 sm:px-10 md:grid-cols-2">
            <img src={visuals.spartFilters} alt={text.filtersAlt[lang]} loading="lazy" className="w-full rounded-lg" />
            <div>
              <h2 className="text-3xl font-black">{text.salesTitle[lang]}</h2>
              <p className="mt-3 max-w-md text-slate-700">{text.salesBody[lang]}</p>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm font-bold">
                <Link href={routeFor("contact", lang)} className="underline underline-offset-4">{text.contact[lang]}</Link>
                <a href={company.portalUrl} className="underline underline-offset-4">Parçabul</a>
                <a href={siteUrl} className="inline-flex items-center gap-1 underline underline-offset-4">SPART <ArrowUpRight size={14} /></a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
