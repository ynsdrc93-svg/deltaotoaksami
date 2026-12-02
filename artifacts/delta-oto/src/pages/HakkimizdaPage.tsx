import { PortalLogo } from "@/components/shared/PortalLogo";
import { useVisuals } from "@/lib/site-settings";
import { useCompany, } from "@/lib/site-settings";
import { useSiteCopy } from "@/lib/site-content";
import React from "react";
import { Link } from "wouter";
import {
  ChevronRight,
  ChevronDown,
  ShieldCheck,
  BadgeCheck,
  Gauge,
  Sprout,
  Route,
  Recycle,
  Laptop,
  ArrowRight,
} from "lucide-react";
import { SiteHeader } from "@/components/shared/SiteHeader";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { useCounter, useReveal } from "../hooks/use-motion";
import { useDocumentMeta } from "@/hooks/use-document-meta";
import { useLang, routeFor, gundemDetailRoute, type Lang } from "@/lib/i18n";
import { useAgenda } from "@/lib/media";
import { joinById } from "@/lib/join-by-id";

// do-d1..do-d4: index.css'te tanımlı sabit stagger gecikmeleri (80/160/240/320ms).
// Tailwind'in JIT taraması bu sınıfları görmese de sorun değil — bunlar Tailwind
// utility'si değil, index.css'te elle yazılmış düz CSS kuralları.
const STAGGER_CLASSES = ["do-d1", "do-d2", "do-d3", "do-d4"];

const FACT_META: {
  id: string;
  order: number;
  published: boolean;
  target: number;
  plus: boolean;
  grouped: boolean;
}[] = [
  { id: "founding-year", order: 1, published: true, target: 1976, plus: false, grouped: false },
  { id: "active-brands", order: 2, published: true, target: 100, plus: true, grouped: false }, // İçerik/UX Revizyon Notu: sitewide marka iddiası 250+ → 100+ değişti
  { id: "active-product-references", order: 3, published: true, target: 250_000, plus: true, grouped: true },
];

const MILESTONE_META = [
  { id: "founding", order: 1, published: true, year: "1976" },
  { id: "umraniye", order: 2, published: true, year: "2018" },
  { id: "tls-depo", order: 3, published: true, year: "2023" },
  { id: "opar-aegean", order: 4, published: true, year: "2026" },
  { id: "anniversary-50", order: 5, published: true, year: "2026" },
];

type FactCopy = { label: string; sub: string };
type MilestoneCopy = { label: string; desc: string };

const VALUE_ICONS = [ShieldCheck, BadgeCheck, Gauge, Sprout];
const ESG_ICONS = [Route, Recycle, Laptop];

export const content = {
  tr: {
    meta: {
      title: "Hakkımızda — Otomotiv Aftermarket'in 50+ Yıllık Kurumsal Birikimi | Delta Oto Aksamı",
      description: "Delta Oto Aksamı’nın 1976'dan bugüne kurumsal tarihçesi, değer çerçevesi, iş birimleri ve GROUPAUTO Türkiye üyeliği.",
    },
    hero: {
      eyebrow: "Kuruluş 1976 · Delta Oto Aksamı",
      title: ["OTOMOTİV AFTERMARKET'İN", "50+ YILLIK", "KURUMSAL BİRİKİMİ"],
      body: "1976'dan bu yana otomotiv yedek parça dağıtım sektöründe faaliyet gösteren Delta Oto Aksamı; güçlü tedarik altyapısı, geniş marka portföyü ve GROUPAUTO Türkiye üyeliğiyle sektörün yapıcı güçlerinden biri olmaya devam etmektedir.",
      cta: "Operasyon Altyapımızı İnceleyin",
    },
    facts: {
      eyebrow: "Rakamlarla Delta Oto Aksamı",
      heading: "Kurumsal Ölçek ve Erişim",
      items: {
        "founding-year": { label: "Kuruluş Yılı", sub: "50+ yıl sektör deneyimi" },
        "active-brands": { label: "Aktif Marka", sub: "Sürekli güncellenen portföy" },
        "active-product-references": { label: "Aktif Ürün Referansı", sub: "Parçabul kataloğunda" },
      } as Record<string, FactCopy>,
    },
    timeline: {
      eyebrow: "Kurumsal Tarihçe",
      heading: "50+ Yıllık Gelişim Kronolojisi",
      listAriaLabel: "Kuruluştan bugüne kurumsal tarihçe zaman çizelgesi",
      items: {
        "founding": { label: "Kuruluş", desc: "Delta Oto Aksamı, 1976’da İstanbul’un Taksim semtinde otomotiv yedek parça dağıtımı alanında faaliyete başladı." },
        "anniversary-50": { label: "50. Kuruluş Yılı", desc: "Delta Oto Aksamı, otomotiv yedek parça dağıtımında 50. yılını kutladı." },
        "umraniye": { label: "Ümraniye’ye Taşınma", desc: "Şirket, Ağustos 2018’de Ümraniye lokasyonuna taşındı." },
        "tls-depo": { label: "TLS Depo", desc: "TLS Depo, 2023 yılında lojistik yapılanmasına katıldı." },
        "opar-aegean": { label: "Opar Ege Bölge Bayiliği", desc: "Nisan 2026’da Opar Ege Bölge Bayiliği süreci başladı." },
      } as Record<string, MilestoneCopy>,
    },
    values: {
      eyebrow: "Kurumsal İlkeler",
      heading: "Değer Çerçevemiz",
      body: "50+ yıllık deneyim, dört temel kurumsal ilke üzerine inşa edilmiştir. Bu ilkeler her karar sürecinde referans alınır.",
      items: [
        { title: "Kurumsal Güvenilirlik", desc: "Ticari ilişkilerde öngörülebilirlik ve taahhüt bütünlüğü, Delta Oto Aksamı’nın temel kurumsal kimliğini oluşturur. Her sipariş ve her iş birliği bu güven çerçevesinde yürütülür." },
        { title: "Ürün Kalite Güvencesi", desc: "Portföydeki her marka, denetimli kaynak doğrulamasından geçer. Kayıt dışı ve sahte ürün sıfır toleranstır; ürün kaynağı ve izlenebilirliği esas alınır." },
        { title: "Operasyonel Mükemmellik", desc: "Siparişten teslimata uzanan sürecin her halkasında performans standardı titizlikle korunur. WMS destekli süreçler, stok doğruluğunu ve hız taahhüdünü güvence altına alır." },
        { title: "Sürdürülebilir Büyüme", desc: "Müşteri portföyünün rekabet gücünü artırmak ve uzun vadeli iş ortaklıkları kurmak, Delta Oto Aksamı’nın büyüme stratejisinin merkezindedir. Kısa vadeli kâr yerine ilişki kalitesi önceliklidir." },
      ],
    },
    gundem: {
      heading: "Haberler",
      readMore: "Devamını Oku",
    },
    groupauto: {
      eyebrow: "Türkiye Ağı",
      heading: "GROUPAUTO Türkiye Üyeliği",
      body: "Delta Oto Aksamı, GROUPAUTO Türkiye’nin iş ortaklarından biridir. Aşağıdaki rakamlar GROUPAUTO Türkiye’nin yurt içindeki ağını gösterir.",
      stats: [["31", "İş Ortağı"], ["67", "Tedarikçi"], ["148", "Dağıtım Noktası"]] as [string, string][],
      exploreLink: "Marka Portföyümüzü İnceleyin",
      benefitsHeading: "İş Ortaklarına Sağlanan Destek",
      benefits: [
        { t: "Ortak satın alma", d: "Merkezi satın alma ve tedarikçi anlaşmaları, iş ortaklarının satın alma gücünü bir araya getirir." },
        { t: "Ürün yönetimi", d: "Tedarikçi ağı, ürün bulunurluğunu ve parça portföyünün yönetimini destekler." },
        { t: "Dijital platformlar", d: "İş ortakları dijital platformlar üzerinden sipariş, stok ve fiyat bilgilerini takip edebilir." },
        { t: "Lojistik ve dağıtım", d: "Entegre depo ve dağıtım ağı, parçaların sevkiyatını ve teslimat takibini destekler." },
      ],
    },
    esg: {
      eyebrow: "Kurumsal Sorumluluk",
      heading: "Çevre ve Sürdürülebilirlik",
      body: "Lojistik ve operasyon süreçlerimizde çevresel etkiyi azaltmaya yönelik uygulamalar hayata geçirilmektedir.",
      imageAlt: "Delta Oto Aksamı lojistik deposu",
      overlayLabel: "Gerçek Operasyon",
      overlayText: "Uygulamalar, Delta Oto Aksamı’nın kendi lojistik merkezlerinde hayata geçirilir.",
      items: [
        { title: "Lojistik Optimizasyonu", desc: "Rota planlaması ve yük konsolidasyonuyla teslimat başına karbon ayak izinin azaltılması hedeflenmektedir." },
        { title: "Ambalaj ve Atık Yönetimi", desc: "Tedarikçilerle birlikte yürütülen ambalaj azaltım çalışmaları ile depo atık yönetimi süreçleri hayata geçirilmiştir." },
        { title: "Sayısal Dönüşüm", desc: "Kağıtsız sipariş ve fatura süreçleri, Parçabul entegrasyonuyla müşteri operasyonlarına sunulmaktadır." },
      ],
    },
    cta: {
      heading: "Delta Oto Aksamı ile İş Ortaklığına Başlayın",
      body: "50+ yıllık kurumsal birikimimizle tanışın; Parçabul üzerinden sipariş verin veya ekibimizle doğrudan iletişime geçin.",
      b2b: "Parçabul",
      contact: "İletişim",
    },
  },
  en: {
    meta: {
      title: "About Us — 50+ Years of Corporate Experience in the Automotive Aftermarket | Delta Oto Aksamı",
      description: "Explore the history of Delta Oto Aksamı, founded in 1976, and its membership in the GROUPAUTO Türkiye network.",
    },
    hero: {
      eyebrow: "Founded 1976 · Delta Oto Aksamı",
      title: ["50+ YEARS OF", "CORPORATE EXPERIENCE", "IN THE AUTOMOTIVE AFTERMARKET"],
      body: "Delta Oto Aksamı has operated in the automotive spare parts distribution industry since 1976. With a strong supply infrastructure, a broad brand portfolio and its GROUPAUTO Türkiye membership, it continues to be one of the industry's constructive forces.",
      cta: "Explore Our Operations Infrastructure",
    },
    facts: {
      eyebrow: "Delta Oto Aksamı by the Numbers",
      heading: "Corporate Scale and Reach",
      items: {
        "founding-year": { label: "Founding Year", sub: "50+ years of industry experience" },
        "active-brands": { label: "Active Brands", sub: "Continuously updated portfolio" },
        "active-product-references": { label: "Active Product References", sub: "In the Parçabul catalogue" },
      } as Record<string, FactCopy>,
    },
    timeline: {
      eyebrow: "Corporate History",
      heading: "A 50+ Year Timeline of Growth",
      listAriaLabel: "Corporate history timeline from founding to today",
      items: {
        "founding": { label: "Founding", desc: "Delta Oto Aksamı began distributing automotive spare parts in Taksim, İstanbul, in 1976." },
        "anniversary-50": { label: "50th Anniversary", desc: "Delta Oto Aksamı marked 50 years in automotive spare parts distribution." },
        "umraniye": { label: "Move to Ümraniye", desc: "The company moved to its Ümraniye location in August 2018." },
        "tls-depo": { label: "TLS Warehouse", desc: "TLS Warehouse joined the logistics network in 2023." },
        "opar-aegean": { label: "Opar Aegean Regional Dealership", desc: "The Opar Aegean Regional Dealership process began in April 2026." },
      } as Record<string, MilestoneCopy>,
    },
    values: {
      eyebrow: "Corporate Principles",
      heading: "Our Value Framework",
      body: "50+ years of experience are built on four core corporate principles. These principles are the reference point in every decision-making process.",
      items: [
        { title: "Corporate Reliability", desc: "Predictability and integrity of commitment in business relationships form the core of Delta Oto Aksamı's corporate identity. Every order and every partnership is carried out within this framework of trust." },
        { title: "Product Quality Assurance", desc: "Every brand in the portfolio undergoes audited source verification. Unregistered and counterfeit products are subject to zero tolerance; we focus on product sourcing and traceability." },
        { title: "Operational Excellence", desc: "Performance standards are carefully maintained at every link in the process from order to delivery. WMS-supported processes safeguard stock accuracy and our commitment to speed." },
        { title: "Sustainable Growth", desc: "Strengthening the competitiveness of our customer portfolio and building long-term business partnerships are at the center of Delta Oto Aksamı's growth strategy. Relationship quality takes priority over short-term profit." },
      ],
    },
    gundem: {
      heading: "News",
      readMore: "Read More",
    },
    groupauto: {
      eyebrow: "Network in Türkiye",
      heading: "GROUPAUTO Türkiye Membership",
      body: "Delta Oto Aksamı is a GROUPAUTO Türkiye business partner. These figures describe GROUPAUTO Türkiye’s network across the country.",
      stats: [["31", "Business Partners"], ["67", "Suppliers"], ["148", "Distribution Points"]] as [string, string][],
      exploreLink: "Explore Our Brand Portfolio",
      benefitsHeading: "Support for business partners",
      benefits: [
        { t: "Joint purchasing", d: "Central purchasing and supplier agreements bring together the purchasing power of business partners." },
        { t: "Product management", d: "The supplier network supports parts availability and portfolio planning." },
        { t: "Digital platforms", d: "Partners can use digital platforms to track orders, stock and prices." },
        { t: "Logistics and distribution", d: "An integrated warehouse and distribution network supports dispatch and delivery tracking." },
      ],
    },
    esg: {
      eyebrow: "Corporate Responsibility",
      heading: "Environment and Sustainability",
      body: "Practices aimed at reducing environmental impact are being implemented across our logistics and operational processes.",
      imageAlt: "Delta Oto Aksamı logistics warehouse",
      overlayLabel: "Real Operations",
      overlayText: "These practices are implemented at Delta Oto Aksamı's own logistics centers.",
      items: [
        { title: "Logistics Optimization", desc: "Route planning and load consolidation aim to reduce the carbon footprint per delivery." },
        { title: "Packaging and Waste Management", desc: "Packaging-reduction efforts carried out together with our suppliers, along with warehouse waste management processes, have been put into practice." },
        { title: "Digital Transformation", desc: "Paperless ordering and invoicing processes are made available to customer operations through Parçabul integration." },
      ],
    },
    cta: {
      heading: "Start a Business Partnership with Delta Oto Aksamı",
      body: "Get to know our 50+ years of institutional heritage; place an order through Parçabul or contact our team directly.",
      b2b: "Parçabul",
      contact: "Contact",
    },
  },
} satisfies Record<Lang, any>;

/** Kurumsal Rakamlar kartı: kart görünüre girince hedef değere sayarak ulaşır (LandingPage'deki MetricItem/CountUp desenine benzer, bu sayfaya özgü sadeleştirilmiş hali). */
function StatCard({ target, plus, grouped, label, sub, lang }: {
  target: number;
  plus: boolean;
  grouped: boolean;
  label: string;
  sub: string;
  lang: Lang;
}) {
  const [started, setStarted] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);
  const count = useCounter(target, 1600, started);

  React.useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setStarted(true); obs.disconnect(); }
    }, { threshold: 0.4 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const display = grouped ? count.toLocaleString(lang === "tr" ? "tr-TR" : "en-GB") : String(count);

  return (
    <div ref={ref} className="h-full border border-slate-200 rounded-xl p-5 sm:p-7 hover:border-[#1B3A8F]/30 hover:shadow-md transition-all group">
      <div className="text-4xl md:text-3xl lg:text-[2.625rem] xl:text-6xl font-black text-slate-900 leading-tight tabular-nums">
        {display}{plus ? "+" : ""}
      </div>
      <div className="text-[12px] font-bold text-[#1B3A8F] uppercase tracking-wider mt-2">{label}</div>
      <div className="text-[12px] text-slate-400 mt-1 leading-snug">{sub}</div>
    </div>
  );
}

function MilestoneTimeline({ t }: { t: (typeof content)["tr"]["timeline"] }) {
  const MILESTONES = joinById(MILESTONE_META, t.items);
  const reveal = useReveal();
  const uid = React.useId();

  const [openId, setOpenId] = React.useState<string | null>(null);
  const [edges, setEdges] = React.useState({ top: false, bottom: false });
  const scrollerRef = React.useRef<HTMLDivElement>(null);
  const rowRefs = React.useRef(new Map<string, HTMLLIElement>());

  const toggle = (id: string) => setOpenId((cur) => (cur === id ? null : id));

  // Yalnızca "üstte/altta daha fazla var" gösterge durumunu günceller —
  // seçime ASLA dokunmaz.
  const updateEdges = React.useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const top = el.scrollTop > 2;
    const bottom = el.scrollTop + el.clientHeight < el.scrollHeight - 2;
    setEdges((prev) => (prev.top === top && prev.bottom === bottom ? prev : { top, bottom }));
  }, []);

  React.useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    updateEdges();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(updateEdges);
    ro.observe(el);
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    return () => ro.disconnect();
  }, [updateEdges]);

  // Açılan satırın (başlık + açıklama) liste görünümünde tam görünmesini
  // sağlar: yalnızca listenin scrollTop'unu ayarlar; satırın kendi üstü asla
  // görünümün dışına itilmez (çok uzun açıklamada başlık öncelikli).
  const ensureVisible = (id: string) => {
    const scroller = scrollerRef.current;
    const row = rowRefs.current.get(id);
    if (!scroller || !row) return;
    // Alt pay, alttaki solma gradyanının (h-12 = 48px) altında kalmamak için
    // daha geniş: açılan açıklamanın son satırı soluk görünmesin.
    const padTop = 12;
    const padBottom = 44;
    const s = scroller.getBoundingClientRect();
    const r = row.getBoundingClientRect();
    const rowTop = r.top - s.top + scroller.scrollTop;
    const rowBottom = rowTop + r.height;
    const viewTop = scroller.scrollTop;
    const viewBottom = viewTop + scroller.clientHeight;
    let next = viewTop;
    if (rowBottom > viewBottom - padBottom) next = rowBottom - scroller.clientHeight + padBottom;
    if (rowTop < next + padTop) next = rowTop - padTop;
    next = Math.max(0, Math.min(next, scroller.scrollHeight - scroller.clientHeight));
    if (Math.abs(next - viewTop) > 1) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      scroller.scrollTo({ top: next, behavior: reduced ? "auto" : "smooth" });
    }
  };

  return (
    <section className="bg-[#1B3A8F] py-20 md:py-24 lg:py-28 text-white overflow-x-clip">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div ref={reveal} className="do-reveal mb-8 md:mb-10 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#7d9bea]">{t.eyebrow}</span>
          <h2 className="text-3xl md:text-4xl font-black mt-2 tracking-tight">{t.heading}</h2>
        </div>

        <div ref={reveal} className="do-reveal relative max-w-4xl">
          <div
            ref={scrollerRef}
            role="region"
            aria-label={t.listAriaLabel}
            tabIndex={0}
            onScroll={updateEdges}
            className="do-thin-scroll relative max-h-[min(300px,72svh)] sm:max-h-[min(340px,72svh)] lg:max-h-[min(380px,72svh)] overflow-y-auto pr-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/60"
          >

            <ol className="list-none m-0 p-0 [--tl-py:1.25rem] [--tl-yw:3.5rem] [--tl-nw:1.5rem] [--tl-lh:22px] sm:[--tl-yw:5rem] sm:[--tl-nw:2rem] sm:[--tl-lh:25px] lg:[--tl-yw:6rem] lg:[--tl-nw:2.5rem] lg:[--tl-lh:28px]">
              {MILESTONES.map((m, i) => {
                const isOpen = openId === m.id;
                const isFirst = i === 0;
                const isLast = i === MILESTONES.length - 1;
                const btnId = `${uid}-tl-btn-${m.id}`;
                const panelId = `${uid}-tl-panel-${m.id}`;
                return (
                  <li
                    key={m.id}
                    ref={(el) => {
                      if (el) rowRefs.current.set(m.id, el);
                      else rowRefs.current.delete(m.id);
                    }}
                    className="relative"
                  >
                    {MILESTONES.length > 1 && (
                      <span
                        aria-hidden="true"
                        className={`absolute left-[calc(var(--tl-yw)+var(--tl-nw)/2)] -translate-x-1/2 w-px bg-white/15 ${
                          isFirst
                            ? "top-[calc(var(--tl-py)+var(--tl-lh)/2)] bottom-0"
                            : isLast
                              ? "top-0 h-[calc(var(--tl-py)+var(--tl-lh)/2)]"
                              : "top-0 bottom-0"
                        }`}
                      />
                    )}
                    <h3 className="m-0">
                      <button
                        type="button"
                        id={btnId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggle(m.id)}
                        className="group relative flex w-full items-start text-left py-[var(--tl-py)] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#7d9bea]"
                      >
                        <span className="w-[var(--tl-yw)] shrink-0 h-[var(--tl-lh)] flex items-center">
                          <span
                            className={`font-black tabular-nums text-lg sm:text-2xl lg:text-3xl leading-none transition-colors duration-300 ${
                              isOpen ? "text-white" : "text-white/80 group-hover:text-white"
                            }`}
                          >
                            {m.year}
                          </span>
                        </span>
                        <span
                          aria-hidden="true"
                          className="w-[var(--tl-nw)] shrink-0 h-[var(--tl-lh)] flex items-center justify-center"
                        >
                          <span
                            className={`relative z-10 block w-3 h-3 rounded-full ring-4 ring-[#1B3A8F] transition-colors duration-300 ${
                              isOpen ? "bg-[#7d9bea]" : "bg-white/40 group-hover:bg-white/60"
                            }`}
                          />
                        </span>
                        <span className="flex-1 min-w-0 flex items-start justify-between gap-3">
                          <span
                            className={`block text-[15px] min-[360px]:text-[16px] sm:text-[18px] lg:text-[20px] font-bold leading-[var(--tl-lh)] transition-colors duration-300 ${
                              isOpen ? "text-white" : "text-white/85 group-hover:text-white"
                            }`}
                          >
                            {m.label}
                          </span>
                          <span className="h-[var(--tl-lh)] shrink-0 flex items-center">
                            <ChevronDown
                              aria-hidden="true"
                              className={`w-4 h-4 transition-transform duration-300 text-white/50 ${isOpen ? "rotate-180" : ""}`}
                              strokeWidth={2}
                            />
                          </span>
                        </span>
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      aria-hidden={!isOpen}
                      inert={!isOpen}
                      onTransitionEnd={(e) => {
                        if (isOpen && e.target === e.currentTarget && e.propertyName === "grid-template-rows") ensureVisible(m.id);
                      }}
                      className={`grid pl-[calc(var(--tl-yw)+var(--tl-nw))] pr-7 transition-[grid-template-rows,visibility,margin-top] duration-300 ease-out ${
                        isOpen ? "grid-rows-[1fr] visible -mt-2" : "grid-rows-[0fr] invisible mt-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="text-white/70 text-[13.5px] sm:text-[14.5px] lg:text-[15px] leading-relaxed max-w-2xl pb-1">{m.desc}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute left-0 right-2 top-0 h-8 rounded-t-lg bg-gradient-to-b from-[#1B3A8F] to-transparent transition-opacity duration-200 ${edges.top ? "opacity-100" : "opacity-0"}`}
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute left-0 right-2 bottom-0 h-12 rounded-b-lg bg-gradient-to-t from-[#1B3A8F] to-transparent transition-opacity duration-200 ${edges.bottom ? "opacity-100" : "opacity-0"}`}
          />
        </div>
      </div>
    </section>
  );
}

export function HakkimizdaPage() {
  const lang = useLang();
  const visuals = useVisuals();
  const company = useCompany();
  const t = useSiteCopy("about", content)[lang];
  useDocumentMeta(t.meta.title, t.meta.description);

  // Değerler ve Sürdürülebilirlik panelleri aynı gözlemciyi paylaşır (StatCard'ın
  // ayrı IntersectionObserver kurma deseni yerine, çok-elemanlı useReveal kaydı).
  const reveal = useReveal();

  const FACT_STATS = joinById(FACT_META, t.facts.items);
  const VALUES = t.values.items.map((v, i) => ({ ...v, icon: VALUE_ICONS[i] }));

  const [activeValueIndex, setActiveValueIndex] = React.useState<number | null>(null);
  const toggleValue = (i: number) => setActiveValueIndex((prev) => (prev === i ? null : i));
  const ESG_ITEMS = t.esg.items.map((e, i) => ({ ...e, icon: ESG_ICONS[i] }));

  const [gundemLead, ...gundemRest] = useAgenda();

  return (
    <div className="do-site bg-white min-h-screen">
      <SiteHeader />

      <section className="relative min-h-[560px] flex items-center text-white overflow-hidden bg-[#0e1016]">
        <div className="absolute inset-0">
          <img
            src={visuals.aboutHero}
            alt=""
            className="w-full h-full object-cover opacity-25"
            style={{ objectPosition: "center 40%" }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0e1016] via-[#0e1016]/80 to-[#0e1016]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0e1016] via-transparent to-transparent" />
        </div>
        <div className="absolute inset-0 do-grid-bg opacity-40" />
        <div className="absolute left-0 top-0 w-[3px] h-full bg-gradient-to-b from-transparent via-[#1B3A8F] to-transparent opacity-60" />

        <div className="w-full max-w-7xl mx-auto px-6 lg:px-8 relative z-10 py-16 lg:py-28">
          <div className="flex items-center gap-3 mb-5 lg:mb-7">
            <div className="w-8 h-[2px] bg-[#4d74d6]" />
            <span className="text-[#7d9bea] text-xs font-bold uppercase tracking-[0.3em]">{t.hero.eyebrow}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[72px] font-black leading-[1.05] tracking-[-0.02em] mb-4 lg:mb-6">
            <span className="do-hero-line">{t.hero.title[0]}</span><br />
            <span className="text-white">{t.hero.title[1]}</span><br />
            <span className="text-[#7d9bea]">{t.hero.title[2]}</span>
          </h1>
          <p className="text-base text-gray-300 leading-[1.8] max-w-2xl mb-6 lg:mb-10 font-light">
            {t.hero.body}
          </p>

          <Link
            href={routeFor("operations", lang)}
            className="do-tap-target inline-flex items-center gap-2.5 bg-[#1B3A8F] hover:bg-[#2547B5] text-white font-semibold text-[13.5px] px-6 py-2.5 rounded-md transition-colors shadow-[0_0_32px_rgba(27,58,143,0.3)] group"
          >
            {t.hero.cta} <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      <section className="bg-white py-20 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div ref={reveal} className="do-reveal mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#1B3A8F]">{t.facts.eyebrow}</span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mt-2 tracking-tight">{t.facts.heading}</h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            {FACT_STATS.map((stat, i) => (
              <div key={stat.id} ref={reveal} className={`do-reveal ${STAGGER_CLASSES[i] ?? ""}`}>
                <StatCard
                  target={stat.target}
                  plus={stat.plus}
                  grouped={stat.grouped}
                  label={stat.label}
                  sub={stat.sub}
                  lang={lang}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <MilestoneTimeline t={t.timeline} />

      <section id={lang === "tr" ? "gundem" : "agenda"} className="bg-white py-24 scroll-mt-24 sm:scroll-mt-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div ref={reveal} className="do-reveal mb-14 max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">{t.gundem.heading}</h2>
          </div>

          <div className="grid lg:grid-cols-5 gap-10 lg:gap-14 overflow-x-clip">
            {gundemLead && (
              <Link
                href={gundemDetailRoute(gundemLead.slug, lang)}
                ref={reveal}
                className="do-reveal-left group block lg:col-span-3"
              >
                <div className="flex items-center gap-3 mb-4 text-[11px] font-bold uppercase tracking-[0.15em]">
                  <span className="text-[#1B3A8F]">{gundemLead.date[lang]}</span>
                  <span className="w-1 h-1 rounded-full bg-slate-300" aria-hidden="true" />
                  <span className="text-slate-400">{gundemLead.category[lang]}</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-black text-slate-900 leading-snug mb-4 group-hover:text-[#1B3A8F] transition-colors">
                  {gundemLead.title[lang]}
                </h3>
                <p className="text-slate-500 text-[15px] leading-[1.8] font-light max-w-xl">{gundemLead.summary[lang]}</p>

                <span className="inline-flex items-center gap-1.5 mt-5 text-[13px] font-semibold text-[#1B3A8F] opacity-100 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 transition-opacity">
                  {t.gundem.readMore} <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            )}

            {gundemRest.length > 0 && (
              <div ref={reveal} className="do-reveal-right lg:col-span-2 pt-6 border-t border-slate-200 lg:pt-0 lg:border-t-0 lg:border-l lg:border-slate-200 lg:pl-10 divide-y divide-slate-100">
                {gundemRest.map((item) => (
                  <Link key={item.slug} href={gundemDetailRoute(item.slug, lang)} className="group block py-5 first:pt-0 last:pb-0">
                    <div className="flex items-center gap-3 mb-2 text-[10.5px] font-bold uppercase tracking-[0.12em]">
                      <span className="text-[#1B3A8F]">{item.date[lang]}</span>
                      <span className="w-1 h-1 rounded-full bg-slate-300" aria-hidden="true" />
                      <span className="text-slate-400">{item.category[lang]}</span>
                    </div>
                    <h4 className="text-[15px] font-bold text-slate-900 leading-snug group-hover:text-[#1B3A8F] transition-colors">{item.title[lang]}</h4>
                    <p className="text-slate-500 text-[13px] leading-relaxed mt-1.5">{item.summary[lang]}</p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-[#f8fafc] py-24 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div ref={reveal} className="do-reveal mb-14 max-w-xl">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#1B3A8F]">{t.values.eyebrow}</span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mt-2 tracking-tight">{t.values.heading}</h2>
            <p className="text-slate-500 mt-3 text-[15px]">{t.values.body}</p>
          </div>

          <div className="rounded-xl border border-slate-200 overflow-hidden bg-white">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-px bg-slate-200">
              {VALUES.map(({ icon: Icon, title, desc }, i) => {
                const isOpen = activeValueIndex === i;

                return (
                  <div
                    key={title}
                    ref={reveal}
                    className={`do-reveal ${STAGGER_CLASSES[i] ?? ""} group relative px-7 py-9 lg:py-10 transition-colors duration-300 bg-white hover:bg-[#1B3A8F] focus-within:bg-[#1B3A8F]`}
                    style={isOpen ? { backgroundColor: "#1B3A8F" } : undefined}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -top-3 right-4 text-[104px] leading-none font-black select-none transition-colors duration-300 ${
                        isOpen ? "text-white/10" : "text-slate-50"
                      } group-hover:text-white/10 group-focus-within:text-white/10`}
                    >
                      0{i + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleValue(i)}
                      aria-expanded={isOpen}
                      className="relative block w-full text-left rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1B3A8F]"
                    >
                      <Icon
                        className={`w-7 h-7 mb-6 transition-colors duration-300 ${
                          isOpen ? "text-white" : "text-[#1B3A8F]/60"
                        } group-hover:text-white group-focus-within:text-white`}
                        strokeWidth={1.5}
                      />
                      <h3
                        className={`text-xl font-black leading-snug transition-colors duration-300 ${
                          isOpen ? "text-white" : "text-[#1B3A8F]"
                        } group-hover:text-white group-focus-within:text-white`}
                      >
                        {title}
                      </h3>
                      <span
                        aria-hidden="true"
                        className={`block h-[2px] mt-3 transition-all duration-300 ${
                          isOpen ? "w-12 bg-white" : "w-6 bg-[#1B3A8F]/30"
                        } group-hover:w-12 group-hover:bg-white group-focus-within:w-12 group-focus-within:bg-white`}
                      />
                      <p
                        className={`text-sm leading-relaxed overflow-hidden transition-all duration-300 ease-out ${
                          isOpen ? "max-h-32 opacity-100 mt-4 text-white/85" : "max-h-0 opacity-0 mt-0 text-slate-500"
                        } group-hover:max-h-32 group-hover:opacity-100 group-hover:mt-4 group-hover:text-white/85 group-focus-within:max-h-32 group-focus-within:opacity-100 group-focus-within:mt-4 group-focus-within:text-white/85`}
                      >
                        {desc}
                      </p>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section
        className="relative isolate bg-[#061440] text-white py-24 overflow-hidden"
        style={{ background: "linear-gradient(118deg, #050f35 0%, #07205f 34%, #0a3786 68%, #0b4aa0 100%)" }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 75% at 90% 6%, rgba(52,140,226,0.34) 0%, rgba(52,140,226,0) 62%), radial-gradient(55% 70% at 2% 102%, rgba(2,8,34,0.62) 0%, rgba(2,8,34,0) 70%), linear-gradient(104deg, rgba(255,255,255,0) 44%, rgba(255,255,255,0.045) 52%, rgba(255,255,255,0) 60%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px"
          style={{ background: "linear-gradient(90deg, rgba(231,223,52,0) 0%, rgba(231,223,52,0.55) 16%, rgba(231,223,52,0) 46%)" }}
        />
        <div className="absolute inset-0 do-grid-bg opacity-40" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-0 aspect-[572/408] w-[420px] sm:w-[600px] lg:w-[820px] -right-[84px] top-[10px] opacity-75 sm:opacity-80 lg:opacity-100 sm:-right-[130px] lg:-right-[110px] lg:top-1/2 lg:-translate-y-1/2"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.20) 0%, rgba(170,205,255,0.11) 55%, rgba(120,170,255,0.04) 100%)",
            WebkitMaskImage: "url(/images/groupauto-g-mark.webp)",
            maskImage: "url(/images/groupauto-g-mark.webp)",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            WebkitMaskSize: "contain",
            maskSize: "contain",
            WebkitMaskPosition: "center",
            maskPosition: "center",
          }}
        />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

          <div className="grid lg:grid-cols-2 gap-14 items-start overflow-x-clip">
            <div ref={reveal} className="do-reveal-left">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#a9c0ff] block mb-4">{t.groupauto.eyebrow}</span>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-6">{t.groupauto.heading}</h2>
              <p className="text-gray-300 leading-[1.85] text-base mb-8 max-w-lg">
                {t.groupauto.body}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-10">
                {t.groupauto.stats.map(([n, l]) => (
                  <div key={l} className="bg-white/[0.06] border border-white/[0.1] rounded-xl p-5 text-center">
                    <div className="text-2xl font-black text-white mb-1">{n}</div>
                    <div className="text-[11px] text-gray-400 uppercase tracking-wide">{l}</div>
                  </div>
                ))}
              </div>
              <Link href={routeFor("partners", lang)} className="inline-flex items-center gap-2 text-[#a9c0ff] text-[14px] font-semibold hover:text-white transition-colors group">
                {t.groupauto.exploreLink} <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div ref={reveal} className="do-reveal-right space-y-4">
              <h3 className="text-[15px] font-bold text-white/80 uppercase tracking-widest mb-6">{t.groupauto.benefitsHeading}</h3>
              {t.groupauto.benefits.map(item => (
                <div key={item.t} className="bg-white/[0.06] border border-white/[0.1] rounded-xl p-5 hover:bg-white/[0.1] transition-colors">
                  <h4 className="text-[15px] font-bold mb-1.5">{item.t}</h4>
                  <p className="text-white/75 text-sm leading-relaxed">{item.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f8fafc] py-20 lg:py-24 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div ref={reveal} className="do-reveal mb-14 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#1B3A8F]">{t.esg.eyebrow}</span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mt-2 tracking-tight">{t.esg.heading}</h2>
            <p className="text-slate-500 mt-3 text-[15px]">{t.esg.body}</p>
          </div>

          <div className="rounded-xl border border-slate-200 overflow-hidden shadow-sm grid lg:grid-cols-5">

            <div ref={reveal} className="do-reveal-left relative lg:col-span-2 aspect-video lg:aspect-auto min-h-[260px]">
              <img
                src={visuals.aboutDepot}
                alt={t.esg.imageAlt}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e1016]/85 via-[#0e1016]/15 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="text-white text-[11px] font-bold uppercase tracking-[0.2em] block mb-1.5">{t.esg.overlayLabel}</span>
                <p className="text-white/85 text-sm leading-snug max-w-xs">{t.esg.overlayText}</p>
              </div>
            </div>

            <div ref={reveal} className="do-reveal-right lg:col-span-3 bg-white divide-y divide-slate-200">
              {ESG_ITEMS.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="group relative flex gap-4 sm:gap-6 items-start p-5 sm:p-7 lg:p-8 hover:bg-slate-50/80 transition-colors duration-300">
                  <div className="absolute left-0 top-0 bottom-0 w-0 group-hover:w-1 bg-[#1B3A8F] transition-all duration-300" aria-hidden="true" />
                  <Icon className="w-7 h-7 text-[#1B3A8F] shrink-0 mt-0.5" strokeWidth={1.5} />

                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-black text-slate-900 mt-1 mb-2 leading-snug">{title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed max-w-md">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#1B3A8F] py-16 text-white overflow-x-clip">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div ref={reveal} className="do-reveal-left">
            <h2 className="text-3xl md:text-4xl font-black tracking-tight">{t.cta.heading}</h2>
            <p className="text-white/75 text-sm mt-2 max-w-lg">{t.cta.body}</p>
          </div>
          <div ref={reveal} className="do-reveal-right flex gap-4 shrink-0">
            <a href={company.portalUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white px-3 py-1.5 transition-colors hover:border-[#1B3A8F]/50 focus-visible:outline-offset-2">
              <PortalLogo />
            </a>
            <Link href={routeFor("contact", lang)} className="do-tap-target border border-white/30 hover:border-white/60 text-white font-medium px-6 py-2.5 rounded-md transition-colors text-[13.5px]">
              {t.cta.contact}
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
