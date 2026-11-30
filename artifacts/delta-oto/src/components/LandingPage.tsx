import { ContactMenuLink } from "@/components/shared/ContactMenuLink";
import React, { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { ChevronRight, ArrowRight, Menu, X } from "lucide-react";
import { useReveal, useScrolled, useCounter, useScrollProgress, useParallax, useEscapeKey } from "../hooks/use-motion";
import { useDocumentMeta } from "../hooks/use-document-meta";
import { SiteFooter } from "./shared/SiteFooter";
import { BrandLogo } from "./shared/BrandLogo";
import { LanguageSwitcher } from "./shared/LanguageSwitcher";
import { CLASSIFIED_BRANDS, type Brand } from "../lib/brands";
import { latestAgendaItems } from "../lib/agenda";
import { useLang, routeFor, gundemDetailRoute, type Lang, type RouteKey } from "../lib/i18n";

// turkey-map-react, LandingPage'in JS entry chunk'ının en büyük tek
// katkısıydı (bkz. LogisticsMap.tsx üst notu) — bu yüzden ayrı bir dosyaya
// taşınıp lazy-import edildi. LandingPage kendisi hâlâ eager kalıyor
// (yalnızca harita alt-bileşeni erteleniyor).
const LogisticsMap = lazy(() => import("./LogisticsMap").then((m) => ({ default: m.LogisticsMap })));

// Şerit, Tedarikçiler sayfasıyla AYNI kaynağı (CLASSIFIED_BRANDS — Excel'in
// sınıflandırılmış markaları) kullanır; Excel'de olmayan markalar burada da
// gösterilmez (bkz. brands.ts UNCLASSIFIED_BRANDS notu). hasVerifiedLogo:false
// olan markalar gerçek logo yerine tipografik yer tutucuyla akar — bkz.
// shared/BrandLogo.tsx (size="strip"). 3 satıra, sabit dilim yerine
// dinamik olarak eşit bölünür; böylece marka sayısı Excel güncellendiğinde
// satırlar otomatik dengelenir. NOT: "100+ marka" (görünür genel iddia,
// bkz. content.partners.body) ile buradaki GERÇEK sınıflandırılmış logo
// sayısı FARKLI kasıtlı şeyler — biri kamuya açık portföy iddiası, diğeri
// şerit/duvarda gösterilen doğrulanmış logo veri kümesi (bkz. Content/UX
// Pass 01 görev tanımı §5).
const STRIP_BRANDS = CLASSIFIED_BRANDS;
const STRIP_ROWS = 3;
const STRIP_CHUNK = Math.ceil(STRIP_BRANDS.length / STRIP_ROWS);
const BRAND_STRIPS = Array.from({ length: STRIP_ROWS }, (_, i) =>
  STRIP_BRANDS.slice(i * STRIP_CHUNK, (i + 1) * STRIP_CHUNK),
).filter((strip) => strip.length > 0);

function CountUp({ target, suffix = "", duration = 1600, className = "" }: { target: number; suffix?: string; duration?: number; className?: string }) {
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const count = useCounter(target, duration, started);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStarted(true); obs.disconnect(); } }, { threshold: 0.4 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return <span ref={ref} className={className}>{started ? count : 0}{suffix}</span>;
}

const NAV_LINKS: { key: RouteKey; label: Record<Lang, string> }[] = [
  { key: "about", label: { tr: "Hakkımızda", en: "About Us" } },
  { key: "partners", label: { tr: "İş Ortaklarımız", en: "Partners" } },
  { key: "operations", label: { tr: "Operasyon ve Lojistik", en: "Operations & Logistics" } },
  { key: "careers", label: { tr: "Kariyer", en: "Careers" } },
  { key: "news", label: { tr: "Medya", en: "News" } },
  { key: "contact", label: { tr: "İletişim", en: "Contact" } },
];

// Tüm sayfa metni — TR kök/varsayılan dil, EN /en altında. Sayfa bileşenleri
// tekrarlanmıyor (bkz. görev talimatı §2); bunun yerine tek JSX ağacı bu
// objeden dile göre okuyor (const t = content[lang]).
const content = {
  tr: {
    meta: {
      title: "Delta Oto Aksamı — Otomotiv Yedek Parça Distribütörü | Kuruluş 1976",
      description: "Delta Oto Aksamı, 1976'dan bu yana 100+ marka ile Türkiye genelinde binek ve hafif ticari araç yedek parça dağıtımı, geniş ürün portföyü ve güçlü lojistik altyapısı sunar. Groupauto üyesi, 81 il dağıtım ağı.",
    },
    tickerItems: ["100+ Marka", "81 İl Dağıtım", "Kuruluş 1976", "GROUPAUTO Üyesi", "Opar Ege Bölge Bayiliği", "Ümraniye Merkez", "Binek & Hafif Ticari", "Dudullu · Gebze · İzmir"],
    hero: {
      eyebrow: "Kuruluş 1976 · Delta Oto Aksamı",
      titleLine1: "50+ YILDIR OTOMOTİV AFTERMARKET'İN",
      titleLine2: "KESİNTİSİZ GÜCÜ",
      body: "Binek ve hafif ticari araç yedek parça pazarında, bağımsız yenileme sektörünü güçlü lojistik altyapımız ve küresel tedarik ağımızla yönlendiriyoruz.",
      ctaContact: "Bize Ulaşın",
      ctaB2B: "Parçabul",
    },
    metrics: {
      eyebrow: "Rakamlarla Güç",
      brands: "Marka",
      provinces: "İl",
      founded: "Kuruluş",
      body: "1976'dan bu yana otomotiv yedek parça dağıtımında istikrarlı bir güç.",
    },
    partnership: {
      eyebrow: "Stratejik İş Birlikleri",
      headline: "Güçlü Bağlantılar. Yerel Uzmanlık.",
      intro: "Delta Oto Aksamı; GROUPAUTO Türkiye yapılanması ve Opar Ege Bölge Bayiliği ile güçlü iş birliklerini, stok ve dağıtım kabiliyetiyle Türkiye pazarında somut değere dönüştürür.",
      groupauto: {
        eyebrow: "Global Ağ",
        title: "GROUPAUTO Türkiye",
        body: "Delta Oto Aksamı, GROUPAUTO Türkiye yapılanması içerisinde güçlü iş ortaklıkları ve yaygın tedarik ağıyla konumlanır. Bu yapı; satış sonrası pazar dinamiklerine hızlı uyum, güçlü marka erişimi ve sektörel iş birliği açısından önemli bir avantaj sağlar.",
        identifier: "GROUPAUTO Türkiye Üyeliği",
      },
      opar: {
        eyebrow: "Bölgesel Ortaklık",
        title: "Opar",
        body: "Delta Oto Aksamı’nın Opar Ege Bölge Bayiliği; bölgesel stok gücü, düzenli sevkiyat yapısı ve yaygın saha organizasyonu ile desteklenir. İzmir merkezli operasyon yapımız sayesinde Ege Bölgesi'nde süreklilik, erişilebilirlik ve güçlü bayi desteği sağlanır.",
        identifier: "Ege Bölge Bayiliği",
      },
    },
    logistics: {
      eyebrow: "Lojistik Altyapı",
      titleLine1: "İstanbul ve İzmir’den.",
      titleLine2: "Türkiye Genelinde Güçlü Dağıtım.",
      body: "İstanbul ve İzmir depolarımızın her birinden Türkiye’nin 81 iline kargo gönderiyoruz. Gün içi dağıtım bölgelerimizde teslimat, stok durumuna, sipariş saatine ve rotaya göre planlanır.",
      hubs: [{ label: "İstanbul · Dudullu", plate: 34 }, { label: "İzmir · Kemalpaşa", plate: 35 }],
      // İçerik/Sanat Yönetimi Turu (§36): eskiden 4 kart vardı — "Her İş Günü
      // Sevkiyat" ve "Türkiye Geneli Dağıtım" bu bölümün kendi başlığı VE
      // gövde metniyle (üç merkez, Türkiye geneli dağıtım) aynı gerçeği
      // ÜÇÜNCÜ kez tekrarlıyordu. Yalnızca bu bölümde henüz söylenmemiş, somut
      // iki kart kaldı: aynı gün sevkiyat koşulu ve stok sorgulama.
      cards: [
        { title: "Gün İçi Teslimat", desc: "Gün içi dağıtım bölgelerinde stoktaki ürünleri sipariş saati ve teslimat rotasına göre aynı gün ulaştırıyoruz." },
        { title: "250.000+ Aktif SKU", desc: "Parçabul kataloğunda 144.000+ yedek parça grubu SKU’su ve 107.000+ Opar SKU’su bulunuyor." },
      ],
    },
    partners: {
      eyebrow: "Yerli ve Global Marka Portföyü",
      title: "İş Ortaklarımız",
      body: "Global ve yerli üreticilerden oluşan 100+ markalık portföyümüz, güçlü stok yapımız ve yaygın dağıtım operasyonumuzla Türkiye genelinde müşterilerimizle buluşuyor.",
      cta: "Tüm iş ortaklarımızı inceleyin",
    },
    agenda: {
      eyebrow: "Gündem",
      titleA: "Sahadaki",
      titleB: "Gelişmeler",
      cta: "Tüm Gündem",
      readMore: "Devamını Oku",
    },
    cta: {
      title: "Yedek Parça Siparişleriniz için Parçabul",
      body: "Portalımız üzerinden yedek parça siparişi verebilir, stok ve fiyat bilgilerine ulaşabilirsiniz.",
      contact: "İletişim",
    },
    leaveModal: {
      title: "Siteden ayrılıyorsunuz",
      body: (name: string) => `${name} için Delta Oto Aksamı sitesinden ayrılıp markanın resmi web sitesine yönlendirileceksiniz.`,
      cancel: "İptal",
      continue: "Devam Et",
    },
    menuOpen: "Menüyü aç",
    menuClose: "Menüyü kapat",
  },
  en: {
    meta: {
      title: "Delta Oto Aksamı — Automotive Aftermarket Parts Distributor | Est. 1976",
      description: "Since 1976, Delta Oto Aksamı has supplied 100+ brands of passenger and light commercial vehicle aftermarket parts across Türkiye, backed by a broad product portfolio and strong logistics infrastructure. GROUPAUTO member, distribution to 81 provinces.",
    },
    tickerItems: ["100+ Brands", "81 Provinces", "Est. 1976", "GROUPAUTO Member", "Opar Aegean Dealership", "Ümraniye HQ", "Passenger & Light Commercial", "Dudullu · Gebze · İzmir"],
    hero: {
      eyebrow: "Established 1976 · Delta Oto Aksamı",
      titleLine1: "50+ YEARS OF AUTOMOTIVE AFTERMARKET'S",
      titleLine2: "UNINTERRUPTED STRENGTH",
      body: "In the passenger and light commercial vehicle spare parts market, we guide the independent aftermarket with our strong logistics infrastructure and global supply network.",
      ctaContact: "Contact Us",
      ctaB2B: "Parçabul",
    },
    metrics: {
      eyebrow: "Power in Numbers",
      brands: "Brands",
      provinces: "Provinces",
      founded: "Established",
      body: "A steady force in automotive spare parts distribution since 1976.",
    },
    partnership: {
      eyebrow: "Strategic Partnerships",
      headline: "Strong Connections. Local Expertise.",
      intro: "Through its position within the GROUPAUTO Türkiye structure and Opar Aegean Regional Dealership, Delta Oto Aksamı combines strong partnerships with deep inventory and nationwide distribution capabilities.",
      groupauto: {
        eyebrow: "Global Network",
        title: "GROUPAUTO Türkiye",
        body: "Delta Oto Aksamı is positioned within the GROUPAUTO Türkiye structure through strong business partnerships and a wide-reaching supply network. This gives us a real edge — fast adaptation to aftermarket dynamics, strong brand access and close industry collaboration.",
        identifier: "GROUPAUTO Türkiye Membership",
      },
      opar: {
        eyebrow: "Regional Partnership",
        title: "Opar",
        body: "Delta Oto Aksamı's Opar Aegean Regional Dealership is backed by strong regional inventory, a consistent dispatch structure and wide-reaching field organization. Our İzmir-based operations deliver continuity, accessibility and strong dealer support across the Aegean Region.",
        identifier: "Aegean Regional Dealership",
      },
    },
    logistics: {
      eyebrow: "Logistics Infrastructure",
      titleLine1: "From İstanbul and İzmir.",
      titleLine2: "Strong Distribution Across Türkiye.",
      body: "Both our İstanbul and İzmir warehouses dispatch by carrier to all 81 provinces of Türkiye. In areas served by local delivery, timing depends on stock availability, order time and route.",
      hubs: [{ label: "İstanbul · Dudullu", plate: 34 }, { label: "İzmir · Kemalpaşa", plate: 35 }],
      cards: [
        { title: "Same-Day Local Delivery", desc: "In-stock orders in our local delivery areas can arrive the same day, depending on order time and route." },
        { title: "250,000+ Active SKUs", desc: "The Parçabul catalogue includes 144,000+ spare parts SKUs and 107,000+ Opar SKUs." },
      ],
    },
    partners: {
      eyebrow: "Local and Global Brand Portfolio",
      title: "Our Partners",
      body: "Our portfolio of more than 100 global and local brands is supported by strong inventory and nationwide distribution capabilities.",
      cta: "View all our partners",
    },
    agenda: {
      eyebrow: "Agenda",
      titleA: "Recent",
      titleB: "Developments",
      cta: "View All Updates",
      readMore: "Read More",
    },
    cta: {
      title: "Order Spare Parts in Parçabul",
      body: "Place spare parts orders and access stock and pricing information through our portal.",
      contact: "Contact",
    },
    leaveModal: {
      title: "You're leaving this site",
      body: (name: string) => `You'll be redirected from the Delta Oto Aksamı site to ${name}'s official website.`,
      cancel: "Cancel",
      continue: "Continue",
    },
    menuOpen: "Open menu",
    menuClose: "Close menu",
  },
} satisfies Record<Lang, any>;

export function LandingPage() {
  const lang = useLang();
  const t = content[lang];
  useDocumentMeta(t.meta.title, t.meta.description);
  const ref = useReveal();
  // Anasayfa önizlemesi: en yeni 2 gündem öğesi, Hakkımızda'daki tam Gündem
  // bölümüyle AYNI kaynaktan (agenda.ts) — kopya içerik yok (bkz. görev
  // talimatı §6).
  const agendaPreview = latestAgendaItems(2);
  // Çift eşik (90 gir / 20 çık): header'ın kendi yükseklik geçişi scroll
  // pozisyonunu hafifçe kaydırabildiği (scroll anchoring) için tek eşik,
  // sınırda ileri-geri salınıma (jitter) yol açıyordu — bkz. useScrolled.
  const scrolled = useScrolled(90, 20);
  const progress = useScrollProgress();
  const heroParallax = useParallax<HTMLImageElement>(0.12);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEscapeKey(() => setMobileOpen(false), mobileOpen);

  // Mobil marka şeridi dokunma davranışı: bir şeride dokunmak YALNIZCA o
  // şeridi durdurur (diğer şeritler akmaya devam eder), bir markaya
  // dokunmak "siteden ayrılıyorsunuz" onayı ister — onaylanana/iptal
  // edilene kadar o şerit duraklı kalır, kullanıcı kazara siteden ayrılmaz.
  // Masaüstü hover-duraklatma (CSS, do-brand-ticker:hover) bundan tamamen
  // bağımsız çalışmaya devam eder — ikisi hiç çakışmaz.
  const [pausedRow, setPausedRow] = useState<number | null>(null);
  const [confirmBrand, setConfirmBrand] = useState<{ brand: Brand; rowIndex: number } | null>(null);
  // GROUPAUTO/Opar Aktif Durum Turu: tek bir activePanel state'i — hangi
  // panel "aktif" (beyaz yüzey) olduğunu tutar, aynı anda yalnızca biri.
  // hover (yalnızca gerçek fare/trackpad — (hover:hover) ile ayrıştırılıyor,
  // BrandLogo.tsx'teki onNavigateAttempt ile BİREBİR AYNI desen) + klavye
  // focus otomatik açar/kapar; onClick dokunmatik için YETKİLİ etkileşim —
  // toggle eder (aynı panele tekrar dokununca kapanır).
  //
  // Dokunmatik Çifte-Tetikleme Turu (canlı iPhone 13 dokunma emülasyonu ile
  // bulundu): (hover:hover) koruması onMouseEnter'ı doğru şekilde engelliyor
  // AMA bir dokunuş aynı zamanda GERÇEK bir `focus` olayı da üretiyor (bir
  // düğmeye ilk dokunuş odağı da o düğmeye taşır) — bu, klavye desteği için
  // KASITLI ve GEREKLİ (focus hover'dan bağımsız çalışmalı). Sorun: focus
  // paneli AÇIYOR, sonra AYNI dokunuşun ürettiği click de ateşleniyor ve
  // toggle mantığı ("zaten açıksa kapat") onu HEMEN KAPATIYOR — net sonuç,
  // bir panelin İLK dokunuşu ters çalışıyordu (açması gerekirken kapanıyordu).
  // Çözüm: bu dokunuşta focus'un ZATEN açtığını hatırlayan bir ref (id
  // bazlı Set) — o an açıksa click bunu bir kez atlıyor, sonraki gerçek
  // dokunuşlar/tıklamalar normal toggle'a devam ediyor.
  const [activePartnerPanel, setActivePartnerPanel] = useState<string | null>(null);
  const justFocusedPanelRef = useRef<Set<string>>(new Set());
  const cancelLeaveRef = useRef<HTMLButtonElement>(null);
  useEscapeKey(() => setConfirmBrand(null), confirmBrand !== null);

  // Tedarikçi şeridi (~60 marka logosu) ilk yüklemede hero/font/JS ile
  // bant genişliği için yarışmasın diye görüntü isteği, kullanıcı bölüme
  // yaklaşana kadar ertelenir. rootMargin geniş tutuldu (1200px) — kullanıcı
  // gerçekten şeride ulaştığında logolar zaten hazır olsun. Satır
  // sarmalayıcılarında sabit h-16 (bkz. JSX) sayesinde bağlama öncesi/sonrası
  // yükseklik birebir aynı kalır — CLS sıfırda kalır, iskelet/spinner yok.
  const [tickerReady, setTickerReady] = useState(false);
  const tickerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = tickerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setTickerReady(true); obs.disconnect(); } },
      { rootMargin: "1200px 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Türkiye haritası (turkey-map-react) entry chunk'ının en büyük tek
  // katkısıydı (bkz. LogisticsMap.tsx) — aynı ticker deseniyle, kullanıcı
  // Operasyon & Lojistik bölümüne yaklaşana kadar lazy-chunk indirilmiyor.
  // Ticker'a göre daha yukarıda olduğu için rootMargin daha dar (800px) ama
  // yine de kullanıcı gerçekten oraya ulaştığında harita zaten hazır olacak
  // kadar geniş. aspectRatio (JSX'te), harita/overlay SVG'lerin ortak
  // viewBox'ıyla ("0 80 1050 585") birebir eşleşiyor — mount öncesi/sonrası
  // yükseklik aynı kalır, CLS sıfırda kalır.
  const [mapReady, setMapReady] = useState(false);
  const mapSectionRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = mapSectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setMapReady(true); obs.disconnect(); } },
      { rootMargin: "800px 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  useEffect(() => {
    document.body.style.overflow = confirmBrand ? "hidden" : "";
    if (confirmBrand) cancelLeaveRef.current?.focus();
    return () => { document.body.style.overflow = ""; };
  }, [confirmBrand]);

  return (
    <div className="do-page min-h-screen bg-white text-slate-900 overflow-x-clip">
      {/* SCROLL PROGRESS */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent pointer-events-none">
        <div className="h-full bg-gradient-to-r from-[#1B3A8F] via-[#2547B5] to-[#7d9bea]" style={{ width: `${progress * 100}%` }}></div>
      </div>

      {/* TICKER BAR */}
      <div className="bg-[#1B3A8F] py-2 overflow-hidden">
        <div className="do-ticker-inner">
          {[...t.tickerItems, ...t.tickerItems].map((item, i) => (
            <span key={i} aria-hidden={i >= t.tickerItems.length} className="px-8 text-xs font-bold uppercase tracking-[0.2em] text-white/90 flex items-center gap-8">
              {item}
              <span className="w-1 h-1 rounded-full bg-white/40 inline-block"></span>
            </span>
          ))}
        </div>
      </div>

      {/* HEADER (light) */}
      <header
        className="sticky top-0 z-50 transition-all duration-300 bg-white/90 backdrop-blur-md border-b border-slate-200"
        style={{ ...(scrolled ? { background: "rgba(255,255,255,0.98)", borderColor: "rgba(15,23,42,0.1)", boxShadow: "0 4px 24px rgba(15,23,42,0.08)" } : {}) }}
      >
        <div className={`w-full px-6 lg:px-10 xl:px-16 flex items-center justify-between transition-[height] duration-300 ${scrolled ? "h-[59px] sm:h-[68px]" : "h-[88px] sm:h-28"}`}>
          {/* Logo — sabit solda. Mobilde (<sm) ~9-10% küçültüldü + 2px yukarı
              optik düzeltme (logo hafif alçak duruyordu) — sm ve üzeri (masaüstü)
              boyut/hizalama birebir korunuyor. Header/Supplier Assets Round:
              SiteHeader.tsx ile birebir aynı yeni logo asset'ine (883x240)
              güncellendi — bkz. o dosyadaki gerekçe yorumu. Görsel/UX
              Düzeltme Turu §1: scrolled durumda motto'suz delta-oto-logo-
              classic.webp'e crossfade — bkz. SiteHeader.tsx'teki birebir
              aynı gerekçe/genişlik hesabı yorumu. */}
          <Link href={routeFor("home", lang)} className="flex items-center shrink-0" aria-label="Delta Oto Aksamı 50. Yıl">
            <span
              className={`relative inline-block shrink-0 transition-[height,width] duration-300 -mt-0.5 sm:mt-0 ${
                scrolled ? "h-9 sm:h-12 w-[133px] sm:w-[177px]" : "h-[58px] sm:h-20 w-[213px] sm:w-[294px]"
              }`}
            >
              <img
                src="/images/delta-oto-header-logo.webp"
                alt=""
                aria-hidden="true"
                width={883}
                height={240}
                className={`absolute inset-0 h-full w-full object-contain object-left transition-opacity duration-300 ${scrolled ? "opacity-0" : "opacity-100"}`}
              />
              <img
                src="/images/delta-oto-logo-classic.webp"
                alt=""
                aria-hidden="true"
                width={918}
                height={222}
                className={`absolute inset-0 h-full w-full object-contain object-left transition-opacity duration-300 ${scrolled ? "opacity-100" : "opacity-0"}`}
              />
            </span>
          </Link>

          {/* Sağ grup: nav + dil + Parçabul butonu — Header Rebalance Round:
              bkz. SiteHeader.tsx'teki birebir aynı gerekçe, gap-3/gap-4 →
              gap-4/gap-5. */}
          <div className="flex items-center gap-4 xl:gap-6 shrink-0">
            <nav className="hidden xl:flex items-center gap-4 2xl:gap-6 text-[13.5px] font-medium tracking-tight text-slate-600">
              {NAV_LINKS.map(({ key, label }) => (
                <div key={key} className="group/contact relative">
<Link  href={routeFor(key, lang)} className="do-nav-link whitespace-nowrap hover:text-[#1B3A8F] transition-colors duration-200">{label[lang]}</Link>
{key === "contact" && <ContactMenuLink lang={lang} desktop />}
</div>
              ))}
            </nav>

            <span className="hidden xl:block w-px h-6 bg-slate-200 shrink-0"></span>

            <div className="hidden xl:block">
              <LanguageSwitcher />
            </div>

            {/* Parçabul — bkz. SiteHeader.tsx'teki birebir aynı desen
                (Header/Supplier Assets Round): SPART header'dan tamamen
                kaldırıldı, B2B artık tek başına duran kompakt bir buton
                (px-4 h-9, text-[11px]) — eski dikey SPART/B2B stack'i
                gitti. */}
            <a href="https://b2b.parcabul.com.tr/login.aspx" target="_blank" rel="noopener noreferrer" className="hidden xl:flex items-center justify-center gap-1.5 px-5 h-9 rounded-[4px] bg-[#1B3A8F] hover:bg-[#2547B5] text-white text-[11px] font-bold tracking-[0.03em] transition-colors group whitespace-nowrap shrink-0">
              {t.hero.ctaB2B.toUpperCase()}
              <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
            </a>

            <button
              type="button"
              aria-label={mobileOpen ? t.menuClose : t.menuOpen}
              aria-expanded={mobileOpen}
              aria-controls="do-landing-mobile-nav"
              onClick={() => setMobileOpen(o => !o)}
              className="xl:hidden inline-flex items-center justify-center w-11 h-11 -mr-2.5 rounded-md text-slate-700 hover:bg-slate-100 transition-colors shrink-0"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile nav panel */}
        <div id="do-landing-mobile-nav" className={`do-mobile-panel xl:hidden border-slate-200 ${mobileOpen ? "do-open border-t" : ""}`}>
          <div>
            <nav className="w-full px-6 py-3 flex flex-col">
              {NAV_LINKS.map(({ key, label }) => (
                <div key={key} className="flex flex-col">
<Link

                  href={routeFor(key, lang)}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-[15px] font-medium text-slate-700 hover:text-[#1B3A8F] border-b border-slate-100 last:border-b-0"
                >
                  {label[lang]}
                </Link>
{key === "contact" && <ContactMenuLink lang={lang} />}
</div>
              ))}
              <div className="py-3 flex items-center justify-between border-t border-slate-100 mt-1 pt-4">
                <span className="text-[13px] font-medium text-slate-500">{lang === "tr" ? "Dil" : "Language"}</span>
                <LanguageSwitcher variant="mobile" />
              </div>
              <a
                href="https://b2b.parcabul.com.tr/login.aspx"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="do-tap-target mt-3 bg-[#1B3A8F] hover:bg-[#2547B5] active:scale-[0.98] text-white text-[13.5px] font-semibold px-6 py-2.5 rounded-md transition-all duration-200 flex items-center justify-center gap-1.5"
              >
                {t.hero.ctaB2B}
                <ArrowRight className="w-4 h-4" />
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* HERO (dark) — mobilde min-h-screen yerine diğer sayfalardaki
          kompakt yükseklik (560px); tam ekran yükseklik yalnızca lg+'da
          korunur, böylece başlık+açıklama+CTA'lar ilk mobil ekranda daha
          yukarıda ve görünür oturur.
          Görsel (Desktop Feedback Round, hero değişimi): yeni "delta50"
          tesis/kamyon filosu fotoğrafı (Codex üretimi) — kompozisyonun
          KENDİSİ zaten solda koyu/loş, sağda aydınlık bir gradyan taşıyor,
          bu yüzden eski görselin ağır opaklık indirimi (65%) ve koyu
          gradyan katmanı burada abartılı kalırdı ("no excessive additional
          overlays if the image already provides enough contrast" — görev
          talimatı). Opaklık ~90%'a çıkarıldı, gradyan katmanı ince/yönlü bir
          "metin okunabilirlik güvencesi"ne indirildi — fotoğrafın kendi
          atmosferi korunuyor. object-position: bina tabelası (~üst-orta/sağ)
          VE kamyon filosu (~alt-sağ) her iki kırpımda da kadraj içinde
          kalacak şekilde ayarlandı (mobilde dar-dikey kırpım konuyu sağa
          kaydırır — solda zaten boş/koyu alan var; masaüstünde geniş-kısa
          kırpım kaynağın neredeyse tamamını gösterir). Hero başlığı/metin/
          parallax mekaniği DEĞİŞMEDİ — yalnızca görsel kaynağı ve onun
          opaklık/gradyan ayarı bu görsele özgü güncellendi. */}
      <section className="relative min-h-[560px] lg:min-h-screen flex items-center overflow-hidden bg-[#0e1016] text-white">
        <div className="absolute inset-0">
          <img
            ref={heroParallax}
            src="/images/delta-oto-hero-facility.webp"
            alt=""
            width={1920}
            height={1081}
            fetchPriority="high"
            className="w-full h-full object-cover object-[88%_50%] lg:object-[50%_38%] opacity-90 will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0e1016]/78 via-[#0e1016]/28 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0e1016]/70 via-transparent to-transparent"></div>
        </div>
        <div className="do-hero-stripe"></div>
        <div className="absolute inset-0 do-grid-bg opacity-60"></div>
        <div className="absolute left-0 top-0 w-[3px] h-full bg-gradient-to-b from-transparent via-[#1B3A8F] to-transparent opacity-60"></div>
        <div className="do-beam"></div>

        <div className="w-full max-w-7xl mx-auto px-6 lg:px-8 relative z-10 pt-14 pb-10 lg:pt-20 lg:pb-32">
          <div className="max-w-4xl">
            <div ref={ref} className="do-reveal flex items-center gap-3 mb-5 lg:mb-8">
              <div className="w-8 h-[2px] bg-[#4d74d6]"></div>
              <span className="text-[#7d9bea] text-xs font-bold uppercase tracking-[0.3em]">{t.hero.eyebrow}</span>
            </div>

            {/* Hero Görsel Turu: titleLine1 artık do-hero-line (beyaz→%55
                saydam gradyan) DEĞİL, düz beyaz. Mobil kırılımda (dar
                genişlik, object-[88%_50%] kırpımı) uzun ifade 3 satıra
                sarınca box-decoration-break:clone HER satıra kendi gradyan
                kuyruğunu uyguluyor — "OTOMOTİV" ve "AFTERMARKET'İN" kelime
                sonları, görselin açık gri bina duvarıyla çakışıp neredeyse
                okunamaz hale geliyordu (canlı mobil QA'da tespit edildi,
                bkz. Operasyon hero'sundaki birebir aynı kök neden). */}
            <h1
              ref={ref}
              className="do-reveal do-d1 text-[34px] sm:text-5xl md:text-6xl lg:text-[72px] xl:text-[80px] font-black leading-[1.05] sm:leading-[1.0] mb-4 lg:mb-6 tracking-[-0.02em] break-words"
            >
              <span className="text-white">{t.hero.titleLine1}</span>
              <br />
              <span className="text-[#7d9bea]">{t.hero.titleLine2}</span>
            </h1>

            <p
              ref={ref}
              className="do-reveal do-d2 text-[17px] text-gray-300 leading-[1.75] max-w-2xl mb-7 lg:mb-12 font-light"
            >
              {t.hero.body}
            </p>

            <div ref={ref} className="do-reveal do-d3 flex flex-wrap gap-4 items-center">
              <Link to={routeFor("contact", lang)}>
                <button className="do-tap-target bg-[#1B3A8F] hover:bg-[#2547B5] active:scale-[0.98] text-white font-semibold px-6 py-2.5 rounded-md text-[13.5px] transition-all duration-200 flex items-center gap-2.5 group shadow-[0_0_32px_rgba(27,58,143,0.3)] hover:shadow-[0_0_48px_rgba(27,58,143,0.45)]">
                  {t.hero.ctaContact}
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <a href="https://b2b.parcabul.com.tr/login.aspx" target="_blank" rel="noopener noreferrer" className="do-tap-target text-gray-200 hover:text-white active:scale-[0.98] text-[13.5px] font-medium flex items-center gap-2 border border-white/15 hover:border-white/30 px-6 py-2.5 rounded-md transition-all duration-200">
                {t.hero.ctaB2B}
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <div className="w-[1px] h-10 bg-gradient-to-b from-transparent to-white animate-pulse"></div>
        </div>
      </section>

      {/* POWER METRICS (light) — üç bağımsız rakam birimi, kart değil; tipografi ve boşlukla ayrışıyor */}
      <section className="relative bg-[#f4f6f9] border-y border-slate-200 py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 do-grid-bg-light"></div>
        <div className="absolute left-0 top-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#1B3A8F]/40 to-transparent"></div>

        <div ref={ref} className="do-reveal max-w-5xl mx-auto px-6 lg:px-8 relative z-10 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#1B3A8F]/60">{t.metrics.eyebrow}</span>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-10 sm:gap-0">
            <div className="px-4 sm:px-12">
              <div className="do-metric-num text-7xl md:text-8xl font-black text-slate-900 tabular-nums leading-none">
                <CountUp target={100} suffix="+" />
              </div>
              <div className="mt-3 text-[13px] font-bold uppercase tracking-[0.2em] text-slate-500">{t.metrics.brands}</div>
            </div>
            <div className="px-4 sm:px-12">
              <div className="do-metric-num text-7xl md:text-8xl font-black text-[#1B3A8F] tabular-nums leading-none">
                <CountUp target={81} />
              </div>
              <div className="mt-3 text-[13px] font-bold uppercase tracking-[0.2em] text-slate-500">{t.metrics.provinces}</div>
            </div>
            <div className="px-4 sm:px-12">
              <div className="do-metric-num text-7xl md:text-8xl font-black text-slate-900 tabular-nums leading-none">1976</div>
              <div className="mt-3 text-[13px] font-bold uppercase tracking-[0.2em] text-slate-500">{t.metrics.founded}</div>
            </div>
          </div>

          <p className="mt-12 text-slate-800 text-base sm:text-xl md:text-2xl font-bold tracking-tight sm:whitespace-nowrap">{t.metrics.body}</p>
        </div>
      </section>

      {/* İŞ ORTAKLARIMIZ (navy) — 3 şerit, dönüşümlü yönlerde kayan marka logoları.
          Homepage Logo Reposition Turu: bu bölüm eskiden Operasyon & Lojistik'in
          ALTINDAYDI (sayfanın çok aşağısında) — kullanıcı talebiyle Power
          Metrics'in HEMEN ALTINA taşındı, böylece ölçek iddiası (100+ Marka/
          81 İl/Kuruluş) hemen ardından somut marka kanıtıyla pekişiyor. JSX
          birebir taşındı — yeniden yazılmadı, kopyalanmadı (eski konumundan
          tamamen kaldırıldı, tek bir yerde var). IntersectionObserver tabanlı
          tickerReady lazy-load (rootMargin: 1200px) konumdan bağımsız çalışır
          — bkz. üstteki hook tanımı — bu taşımayla bozulmadı, yalnızca bölüm
          artık ilk viewport'a daha yakın olduğu için tetiklenmesi erken olur
          (beklenen/istenen sonuç, "önce güven sinyali" hedefiyle tutarlı).
          Eskiden "Tedarikçilerimiz" — görünür terminoloji güncellendi (bkz.
          görev talimatı §4, §11). Logolar artık orijinal marka renklerinde
          (grayscale kaldırıldı, bkz. shared/BrandLogo.tsx). */}
      <section className="bg-[#1B3A8F] py-20 md:py-24 overflow-hidden relative">
        <div className="absolute inset-0 do-grid-bg opacity-20"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 mb-14">
          <p ref={ref} className="do-reveal text-[#7d9bea] text-xs font-bold uppercase tracking-[0.3em] mb-4 flex items-center gap-3">
            <span className="w-8 h-[2px] bg-[#7d9bea] inline-block"></span>
            {t.partners.eyebrow}
          </p>
          <h2 ref={ref} className="do-reveal do-d1 text-4xl md:text-5xl font-black text-white tracking-tight leading-tight mb-4">
            {t.partners.title}
          </h2>
          <p ref={ref} className="do-reveal do-d2 text-white/60 text-sm max-w-xl leading-relaxed">
            {t.partners.body}
          </p>
        </div>

        <div ref={tickerRef} className="relative z-10 flex flex-col gap-5">
          {BRAND_STRIPS.map((strip, rowIndex) => (
            <div
              key={rowIndex}
              className="overflow-hidden h-16"
              onTouchStart={() => setPausedRow(rowIndex)}
              onTouchEnd={() => setPausedRow((r) => (r === rowIndex ? null : r))}
              onTouchCancel={() => setPausedRow((r) => (r === rowIndex ? null : r))}
            >
              {tickerReady && (
                <div
                  className={rowIndex === 1 ? "do-brand-ticker" : "do-brand-ticker-reverse"}
                  style={{ animationPlayState: pausedRow === rowIndex || confirmBrand?.rowIndex === rowIndex ? "paused" : undefined }}
                >
                  {[...strip, ...strip].map((b, i) => {
                    const isDuplicate = i >= strip.length;
                    return (
                      <BrandLogo
                        key={`${b.slug}-${i}`}
                        brand={b}
                        size="strip"
                        hidden={isDuplicate}
                        onNavigateAttempt={(brand) => setConfirmBrand({ brand, rowIndex })}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 mt-12 text-center">
          <Link href={routeFor("partners", lang)} className="inline-flex items-center gap-2 text-white font-semibold text-sm hover:text-[#7d9bea] transition-colors group">
            {t.partners.cta}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* STRATEGIC PARTNERSHIP (navy) — GROUPAUTO Türkiye ve Opar BİREBİR eşit
          boyutta iki editoryal panel: aynı kart çerçevesi, aynı tip ölçeği,
          aynı boşluk/dolgu, aynı bilgi mimarisi (logo → açıklama → metinsel
          kimlik satırı, uydurma rakam yok). Her iki logo da artık beyaz-
          negatif ve doğrudan panelin lacivert zemininde duruyor — kutu/chip/
          border yok (bkz. ortak h-11 hizalama bandı, görsel çerçeve değil).
          Opar .ai kaynağından pdftocairo ile çıkarılmış temiz vektör SVG'nin
          (yalnızca 3 path, rasterize değil) path fill'leri beyaza boyandı.
          GROUPAUTO Türkiye logosu (gatr.png kaynağından, trim + webp) daha
          sonraki bir turda sağlandı ve eski International wordmark'ın
          yerine geçti — bkz. .map() dizisindeki logoSrc. */}
      <section className="py-20 md:py-28 relative overflow-hidden text-white" style={{ background: "linear-gradient(135deg, #1B3A8F 0%, #14275c 100%)" }}>
        <div className="absolute inset-0 do-grid-bg opacity-40"></div>
        <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent pointer-events-none"></div>
        <div className="do-beam do-beam-delay"></div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl mb-12 md:mb-16">
            <p ref={ref} className="do-reveal text-blue-200 text-xs font-bold uppercase tracking-[0.3em] mb-5 flex items-center gap-3">
              <span className="w-8 h-[2px] bg-blue-300 inline-block"></span>
              {t.partnership.eyebrow}
            </p>
            <h2 ref={ref} className="do-reveal do-d1 do-accent-line-light text-4xl md:text-5xl font-black text-white mb-6 tracking-tight leading-[1.1]">
              {t.partnership.headline}
            </h2>
            <p ref={ref} className="do-reveal do-d2 text-[17px] text-blue-100/80 leading-[1.8] font-light">
              {t.partnership.intro}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {/* GROUPAUTO Türkiye logosu: gatr.png kaynağından (kullanıcı
                sağladı) — trim edilip küçük bir kenar boşluğuyla webp'e
                dönüştürüldü, sanat yeniden çizilmedi/bozulmadı. Zaten beyaz-
                negatif olarak geldiği için doğrudan panelin lacivert
                zemininde duruyor, Opar'ın beyaz SVG'siyle birebir aynı
                muamele (kutu/chip/border yok, ortak h-11 hizalama bandı).

                Aktif Durum Turu: her panelin bir activeLogoSrc'si var —
                dolduysa panel etkileşimli (hover/focus/tap ile beyaz
                yüzeye geçer, ilgili renkli logo çapraz geçişle görünür).
                Opar: opar-logo.svg (opar-logo-white.svg ile AYNI path
                geometrisi, yalnızca dolgu rengi lacivert). GROUPAUTO
                Türkiye Turu 2 (bu tur): kullanıcı orijinal renkli logoyu
                sağladı (groupauto-turkiye-logo-color.webp) — mevcut beyaz-
                negatif wordmarkla (groupauto-turkiye-logo.webp) AYNI
                kompozisyon (G-simge + GROUPAUTO + Türkiye), rozet değil;
                en-boy oranı doğrulandı (900:183 ≈ 4.92:1 negatif,
                2000:408 ≈ 4.90:1 renkli — aynı sanatın farklı çözünürlükte
                dışa aktarımı, kırpma/oran farkı yok). Artık Opar ile
                BİREBİR aynı etkileşim MEKANİĞİni kullanıyor (hover/focus/tap
                machinery ortak) — yalnızca aktif YÜZEY RENGİ marka bazlı
                ayrıştı: GROUPAUTO aktifte beyaz zemin, Opar aktifte sarı
                zemin (bg-[#FBBF24], kullanıcı talebi) kullanıyor; lacivert
                logo/metin renkleri her iki zeminde de yeterli kontrastla
                okunduğu için değişmedi. */}
            {[
              { id: "groupauto", data: t.partnership.groupauto, logoSrc: "/images/groupauto-turkiye-logo.webp", logoAlt: "GROUPAUTO Türkiye", logoW: 900, logoH: 183, activeLogoSrc: "/images/groupauto-turkiye-logo-color.webp" as string | null, refClass: "do-reveal-left" },
              { id: "opar", data: t.partnership.opar, logoSrc: "/images/opar-logo-white.svg", logoAlt: "Opar", logoW: 849, logoH: 341, activeLogoSrc: "/images/opar-logo.svg" as string | null, refClass: "do-reveal-right" },
            ].map(({ id, data, logoSrc, logoAlt, logoW, logoH, activeLogoSrc, refClass }) => {
              const isInteractive = !!activeLogoSrc;
              const isActive = isInteractive && activePartnerPanel === id;
              const isOpar = id === "opar";
              const Tag = isInteractive ? "button" : "div";
              return (
                <div key={data.title} ref={ref} className={`${refClass} relative`}>
                  <Tag
                    type={isInteractive ? "button" : undefined}
                    aria-pressed={isInteractive ? isActive : undefined}
                    onMouseEnter={isInteractive ? () => { if (window.matchMedia("(hover: hover)").matches) setActivePartnerPanel(id); } : undefined}
                    onMouseLeave={isInteractive ? () => { if (window.matchMedia("(hover: hover)").matches) setActivePartnerPanel((c) => (c === id ? null : c)); } : undefined}
                    onFocus={isInteractive ? () => { justFocusedPanelRef.current.add(id); setActivePartnerPanel(id); } : undefined}
                    onBlur={isInteractive ? () => { justFocusedPanelRef.current.delete(id); setActivePartnerPanel((c) => (c === id ? null : c)); } : undefined}
                    onClick={isInteractive ? () => {
                      if (justFocusedPanelRef.current.has(id)) { justFocusedPanelRef.current.delete(id); return; }
                      setActivePartnerPanel((c) => (c === id ? null : id));
                    } : undefined}
                    className={`do-partner-panel relative rounded-xl overflow-hidden group p-8 flex flex-col w-full text-left transition-colors duration-300 ${
                      isActive
                        ? isOpar
                          ? "bg-[#FBBF24] border border-transparent shadow-xl shadow-black/20"
                          : "bg-white border border-transparent shadow-xl shadow-black/20"
                        : "border border-white/15 bg-white/[0.06] backdrop-blur-sm"
                    } ${isInteractive ? "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1B3A8F]" : ""}`}
                  >
                    {!isActive && <div className="do-card-beam"></div>}
                    {/* Logo çerçevesiz: her iki logo da (GROUPAUTO zaten beyaz-negatif,
                        Opar artık beyaz-negatif SVG olarak) doğrudan panelin lacivert
                        zemininde duruyor — kutu/chip/border yok. Ortak h-11 yükseklik
                        bandı yalnızca hizalama için, görsel bir çerçeve değil. */}
                    <div className="relative z-10 flex items-center justify-between gap-4 mb-7">
                      <div className="h-11 flex items-center shrink-0 relative">
                        {/* Çapraz geçiş: iki görsel de baştan render edilip opacity ile
                            geçiş yapıyor (src DEĞİŞTİRİLMİYOR) — "logo değişiminde
                            yükleme parlaması/boş görüntü olmasın" kısıtı için; ikinci
                            görsel önceden yüklenmemiş olsaydı ilk hover'da bir an boş
                            kalabilirdi. */}
                        <img
                          src={logoSrc}
                          alt={logoAlt}
                          width={logoW}
                          height={logoH}
                          className={`do-partner-logo h-11 w-auto object-contain transition-opacity duration-300 ${isActive ? "opacity-0" : "opacity-100"}`}
                        />
                        {activeLogoSrc && (
                          <img
                            src={activeLogoSrc}
                            alt={logoAlt}
                            width={logoW}
                            height={logoH}
                            className={`do-partner-logo absolute inset-0 h-11 w-auto object-contain transition-opacity duration-300 ${isActive ? "opacity-100" : "opacity-0"}`}
                          />
                        )}
                      </div>
                      <span className={`text-[10px] font-black tracking-[0.25em] uppercase text-right transition-colors duration-300 ${isActive ? (isOpar ? "text-[#1B3A8F]/70" : "text-slate-500") : "text-blue-200/50"}`}>
                        {data.eyebrow}
                      </span>
                    </div>
                    {/* Logo altında marka adı tekrarı kaldırıldı — logo kendisi
                        kimliği zaten taşıyor (görev talimatı). Açıklama, logo
                        satırının mb-7 boşluğunun hemen ardından doğal olarak
                        başlıyor; ayrı bir üst boşluk eklenmedi. */}
                    <p className={`relative z-10 text-sm leading-relaxed font-light transition-colors duration-300 ${isActive ? "text-[#1B3A8F]/85" : "text-blue-100/70"}`}>
                      {data.body}
                    </p>
                    {/* GROUPAUTO Türkiye ve Opar artık aynı biçimde: doğrulanmamış
                        uluslararası rakamlar yerine sessiz, metinsel bir kimlik
                        satırı — iki panel arasında birebir aynı bilgi mimarisi,
                        tam görsel simetri (görev talimatı: "equal content
                        hierarchy"). */}
                    <div className={`relative z-10 mt-6 pt-6 border-t transition-colors duration-300 ${isActive ? (isOpar ? "border-[#1B3A8F]/15" : "border-slate-200") : "border-white/10"}`}>
                      <div className={`text-xs font-black uppercase tracking-[0.2em] transition-colors duration-300 ${isActive ? "text-[#1B3A8F]" : "text-white"}`}>
                        {data.identifier}
                      </div>
                    </div>
                  </Tag>
                  {isOpar && (
                    <Link href={routeFor("operations", lang) + "#depolar"} className="mt-4 flex items-center gap-4 rounded-xl border border-white/15 p-2 text-sm font-semibold text-white hover:bg-white/10">
                      <img src="/images/operations-izmir-interior.webp" alt="" loading="lazy" className="h-16 w-28 rounded-lg object-cover" />
                      {lang === "tr" ? "İzmir Ana Depo" : "İzmir Main Warehouse"}
                      <ArrowRight className="ml-auto mr-2 h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* OPERATIONS & LOGISTICS (dark) */}
      <section className="relative overflow-hidden bg-[#0e1016] text-white">
        <div className="absolute inset-0 do-grid-bg"></div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 md:py-28 relative z-10 w-full">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16 mb-14">
            <div className="lg:w-[44%] shrink-0">
              <p ref={ref} className="do-reveal text-[#7d9bea] text-xs font-bold uppercase tracking-[0.3em] mb-5 flex items-center gap-3">
                <span className="w-8 h-[2px] bg-[#4d74d6] inline-block"></span>
                {t.logistics.eyebrow}
              </p>
              <h2 ref={ref} className="do-reveal do-d1 text-4xl md:text-5xl font-black text-white mb-8 leading-[1.1] tracking-tight">
                {t.logistics.titleLine1}<br />
                <span className="text-[#7d9bea]">{t.logistics.titleLine2}</span>
              </h2>
              <p ref={ref} className="do-reveal do-d2 text-[16px] text-gray-300 leading-[1.85] font-light">
                {t.logistics.body}
              </p>
              <div ref={ref} className="do-reveal do-d3 flex flex-wrap gap-x-6 gap-y-2 mt-8">
                {t.logistics.hubs.map((h) => (
                  <div key={h.plate} className="flex items-center gap-2 text-[13px] text-gray-300">
                    <span className="w-2 h-2 rounded-full bg-[#7d9bea] inline-block"></span>
                    {h.label}
                  </div>
                ))}
              </div>
            </div>

            <div
              ref={(el) => { ref(el); mapSectionRef.current = el; }}
              className="do-reveal-right lg:w-[56%] w-full relative"
              style={{ aspectRatio: "1050 / 585" }}
            >
              {mapReady && (
                <Suspense fallback={null}>
                  <LogisticsMap />
                </Suspense>
              )}
            </div>
          </div>

          <div ref={ref} className="do-reveal do-d3 grid sm:grid-cols-2 gap-4 max-w-2xl">
            {t.logistics.cards.map((card, i) => (
              <div key={card.title} ref={ref} className={`do-reveal ${i > 0 ? `do-d${i}` : ""} group relative border border-white/10 rounded-xl p-6 hover:border-white/30 hover:bg-white/[0.06] transition-all duration-300 cursor-default`}>
                <div className="w-1.5 h-1.5 rounded-full bg-[#4d74d6] mb-4"></div>
                <h3 className="text-[14px] font-bold text-white mb-2 leading-snug">{card.title}</h3>
                <p className="text-[13px] text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GÜNDEM (light) — eskiden "Gündem & Vizyon", eşit iki kutulu bir
          ızgaraydı. Bu turda: "Vizyon" kavramı kaldırıldı (kullanıcı kararı,
          bkz. görev talimatı §4); veri artık paylaşılan agenda.ts'ten geliyor
          (Hakkımızda'nın tam Gündem bölümüyle AYNI kaynak — kopya içerik
          yok); sunum eşit-kutu ızgarasından editoryal bir hiyerarşiye
          geçti — büyük/öncelikli bir gelişim + ona göre daha sakin ikincil
          bir gelişim, tıklanabilir (kendi detay sayfasına gider). "Tüm
          Gündem" CTA'sı Hakkımızda'daki tam Gündem bölümüne gider. */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-14 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div>
              <p ref={ref} className="do-reveal text-[#1B3A8F] text-xs font-bold uppercase tracking-[0.3em] mb-4 flex items-center gap-3">
                <span className="w-8 h-[2px] bg-[#1B3A8F] inline-block"></span>
                {t.agenda.eyebrow}
              </p>
              <h2 ref={ref} className="do-reveal do-d1 text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                {t.agenda.titleA} <span className="text-[#1B3A8F]">{t.agenda.titleB}</span>
              </h2>
            </div>
            <Link
              ref={ref}
              href={routeFor("news", lang)}
              className="do-reveal do-d2 inline-flex items-center gap-2 text-[#1B3A8F] font-semibold text-sm hover:text-[#2547B5] transition-colors shrink-0 group"
            >
              {t.agenda.cta}
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid lg:grid-cols-5 gap-10 lg:gap-14 items-start">
            {agendaPreview.map((item, i) => {
              const isLead = i === 0;
              return (
                <Link
                  key={item.slug}
                  href={gundemDetailRoute(item.slug, lang)}
                  ref={ref}
                  className={`group block ${
                    isLead
                      ? "lg:col-span-3 do-reveal-left"
                      : "lg:col-span-2 do-reveal-right pt-6 border-t border-slate-200 lg:pt-0 lg:border-t-0 lg:pl-10 lg:border-l"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-4 text-[11px] font-bold uppercase tracking-[0.15em]">
                    <span className="text-[#1B3A8F]">{item.date[lang]}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300" aria-hidden="true" />
                    <span className="text-slate-400">{item.category[lang]}</span>
                  </div>
                  <h3 className={`font-black text-slate-900 leading-snug group-hover:text-[#1B3A8F] transition-colors ${isLead ? "text-2xl md:text-3xl mb-4" : "text-lg mb-3"}`}>
                    {item.title[lang]}
                  </h3>
                  <p className={`text-slate-500 leading-[1.8] font-light ${isLead ? "text-[15px] max-w-xl" : "text-[14px]"}`}>
                    {item.summary[lang]}
                  </p>
                  {/* Mobil Okunurluk Turu: dokunmatik cihazda hover hiç
                      tetiklenmediği için "Devamını Oku" ipucu görünmez
                      kalıyordu — artık varsayılan görünür, yalnızca GERÇEK
                      hover destekleyen cihazlarda (fare/trackpad) başlangıçta
                      soluk kalıp hover'da beliriyor. */}
                  <span className="inline-flex items-center gap-1.5 mt-5 text-[13px] font-semibold text-[#1B3A8F] opacity-100 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 transition-opacity">
                    {t.agenda.readMore} <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA BAND (navy) */}
      <section className="relative py-16 md:py-24 bg-[#1B3A8F] overflow-hidden text-white">
        <div className="absolute inset-0 do-grid-bg opacity-30"></div>
        <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-white/5 blur-3xl pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 ref={ref} className="do-reveal text-3xl md:text-4xl font-black text-white tracking-tight">
              {t.cta.title}
            </h2>
            <p ref={ref} className="do-reveal do-d1 text-white/75 text-base mt-3">
              {t.cta.body}
            </p>
          </div>
          <div ref={ref} className="do-reveal do-d2 flex gap-4 shrink-0">
            <a href="https://b2b.parcabul.com.tr/login.aspx" target="_blank" rel="noopener noreferrer" className="do-tap-target bg-white text-[#1B3A8F] font-bold px-6 py-2.5 rounded-md hover:bg-gray-100 active:scale-[0.98] transition-colors text-[13.5px] flex items-center gap-2 group">
              <img src="/images/parcabul-logo.png" alt="" width={400} height={100} className="h-5 w-auto" />
              {t.hero.ctaB2B}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
            <Link to={routeFor("contact", lang)}>
              <button className="do-tap-target border border-white/30 hover:border-white/60 active:scale-[0.98] text-white font-medium px-6 py-2.5 rounded-md transition-colors text-[13.5px]">
                {t.cta.contact}
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* "Siteden ayrılıyorsunuz" onayı — yalnızca dokunmatik cihazda, marka
          şeridindeki bir logoya dokunulduğunda devreye girer (bkz.
          BrandLogo onNavigateAttempt). Masaüstü tıklaması bunu hiç görmez. */}
      <div
        className={`fixed inset-0 z-[90] flex items-center justify-center p-6 transition-opacity duration-200 ${
          confirmBrand ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!confirmBrand}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setConfirmBrand(null)} />
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.leaveModal.title}
          className={`relative bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 transition-all duration-200 ${
            confirmBrand ? "translate-y-0 scale-100" : "translate-y-2 scale-95"
          }`}
        >
          <h3 className="text-lg font-black text-slate-900 mb-2">{t.leaveModal.title}</h3>
          <p className="text-slate-500 text-[13.5px] leading-relaxed mb-6">
            {confirmBrand ? t.leaveModal.body(confirmBrand.brand.name) : ""}
          </p>
          <div className="flex gap-3">
            <button
              ref={cancelLeaveRef}
              type="button"
              onClick={() => setConfirmBrand(null)}
              className="flex-1 border border-slate-200 text-slate-600 font-semibold text-[13.5px] px-4 py-3 rounded-md hover:bg-slate-50 transition-colors"
            >
              {t.leaveModal.cancel}
            </button>
            <button
              type="button"
              onClick={() => {
                if (confirmBrand?.brand.website) {
                  window.open(confirmBrand.brand.website, "_blank", "noopener,noreferrer");
                }
                setConfirmBrand(null);
              }}
              className="flex-1 bg-[#1B3A8F] hover:bg-[#2547B5] text-white font-semibold text-[13.5px] px-4 py-3 rounded-md transition-colors"
            >
              {t.leaveModal.continue}
            </button>
          </div>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
