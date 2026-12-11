import { PARTS_PARTNERSHIPS } from "@/lib/parts-partnerships";
import { PortalLogo } from "@/components/shared/PortalLogo";
import React, { useEffect, useState } from "react";
import { ChevronRight, ChevronLeft, ChevronDown, Check, Search, X, Pause, Play } from "lucide-react";
import { SiteHeader } from "@/components/shared/SiteHeader";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { CLASSIFIED_BRANDS, GLOBAL_BRANDS, YERLI_BRANDS, SPART_WEBSITE_URL, type Brand } from "@/lib/brands";
import { PRODUCT_CATEGORIES, MACRO_FAMILIES, type ProductCategory } from "@/lib/categories";
import { useEscapeKey, useReveal, usePrefersReducedMotion } from "@/hooks/use-motion";
import { useMeasuredMarquee } from "@/hooks/use-measured-marquee";
import { joinById } from "@/lib/join-by-id";
import { useDocumentMeta } from "@/hooks/use-document-meta";
import { useLang, type Lang } from "@/lib/i18n";

// Neden Delta Oto — veri modeli (Turu 6): her kartın YAPISAL alanları burada,
// dil-bağımsız (id/order/published/image/focalPoint); dile göre değişen METİN
// (title/desc/alt) content.*.advantages.items içinde AYNI `id` ile anahtarlanan
// bir SÖZLÜKTE. İkisi `joinById` ile id üzerinden birleşir (bkz.
// src/lib/join-by-id.ts) — index'e göre eşleme YOK.
//
// ESKİ HATA: `REASON_META.filter(published).sort(order).map((m, i) => ({...m,
// ...t.advantages.items[i]}))` — `i` filtre+sıralama SONRASI konumdur, metin
// dizisi ise sabit orijinal sıradadır; bir kart gizlenince ya da `order`
// değişince her kart bir başkasının başlığını/açıklamasını alırdı (id tek
// başına çözmüyordu, çünkü birleştirmede hiç kullanılmıyordu). Artık görsel,
// başlık, açıklama, alt metin, sıra ve yayın durumu aynı kaydın id'sine bağlı.
// `published: false` bir kartı silmeden yayından kaldırır; sıra yalnızca
// `order` alanıyla belirlenir. Kod hiçbir yerde "7 kart" varsayımı yapmıyor.
//
// `image` / `focalPoint` (object-position): kart görseli ve odak noktası.
const REASON_META: { id: string; order: number; published: boolean; image: string; focalPoint: string }[] = [
  { id: "stok", order: 1, published: true, image: "/images/operations-gebze-interior.webp", focalPoint: "50% 50%" },
  { id: "erisim", order: 2, published: true, image: "/images/reasons/erisim.webp", focalPoint: "50% 50%" },
  { id: "tek-muhatap", order: 3, published: true, image: "/images/reasons/tek-muhatap.webp", focalPoint: "50% 50%" },
  { id: "guven", order: 4, published: true, image: "/images/reasons/guven.webp", focalPoint: "50% 50%" },
  { id: "deneyim", order: 5, published: true, image: "/images/reasons/deneyim.webp", focalPoint: "50% 50%" },
  { id: "urun-cesitliligi", order: 6, published: true, image: "/images/reasons/urun-cesitliligi.webp", focalPoint: "50% 50%" },
  { id: "dijital-kolaylik", order: 7, published: true, image: "/images/reasons/dijital-kolaylik.webp", focalPoint: "50% 50%" },
];

type ReasonCopy = { title: string; desc: string; alt: string };

const content = {
  tr: {
    meta: {
      title: "İş Ortaklarımız — 100+ Marka, Tek Çatı | Delta Oto Aksamı",
      description: "Delta Oto Aksamı’nın Ege Bölgesi’ndeki orijinal parça dağıtımı, yedek parça markaları ve ürün grupları.",
    },
    hero: {
      eyebrow: "Ürün Portföyü · 100+ Marka",
      title: ["GLOBAL KALİTE,", "TEK ÇATI"],
      body: "Ege Bölgesi’ndeki orijinal parça dağıtımımızı ve bağımsız yenileme pazarında sunduğumuz markaları inceleyin.",
      cta: "Parçabul",
    },
    brandWall: {
      eyebrow: "Bağımsız Yenileme Pazarı · IAM",
      heading: (n: number) => `${n} Markanın Tek Çatısı`,
      desc: "Binek ve hafif ticari araçlar için tedarik ettiğimiz yerli ve uluslararası markaları inceleyin.",
      searchPlaceholder: "Marka ara...",
      searchLabel: "Marka ara",
      noResults: (q: string) => `"${q}" ile eşleşen marka bulunamadı.`,
      globalLabel: "Global Markalar",
      domesticLabel: "Yerli Markalar",
    },
    categories: {
      eyebrow: "Ürün Kategorileri",
      heading: "Uçtan Uca Kategori Kapsamı",
      countCategories: (n: number) => `${n} kategori`,
      countFamilies: (n: number) => `${n} ürün ailesi`,
      colFamily: "Ürün Ailesi",
      colSubcategory: "Alt Kategori",
      itemsSuffix: (n: number) => `${n} kategori`,
      relatedBrands: "İlgili Markalar",
      brandsSuffix: (n: number) => `${n} marka`,
      viewInB2B: "Parçabul’da incele",
      prevFamily: "Önceki ürün ailesi",
      nextFamily: "Sonraki ürün ailesi",
      allFamilies: "Tüm Aileler",
      allFamiliesTitle: "Tüm Ürün Aileleri",
      close: "Kapat",
    },
    // İçerik/Görsel Hijyeni Turu: standalone "Kalite Güvencesi" bölümü
    // (statement/intro/principles) TAMAMEN kaldırıldı — kullanıcı bunu
    // yapay/fazla-açıklamalı/AI tarafından yazılmış hissi veren, gereksiz
    // bir bağımsız modül olarak reddetti. Mesajın kendisi (kayıt dışı/sahte
    // ürüne sıfır tolerans) silinmedi — Operasyon > Sistem ve Kalite'ye
    // taşındı (bkz. OperasyonPage.tsx capabilities.items[0]), burada tekrar
    // etmeye gerek yok.
    //
    // Neden Delta Oto — Tur 3 Yeniden Kurulum: eski 4 sütunlu eşit-grid
    // (50+ güven bloğu + 3 madde) TAMAMEN kaldırıldı. Yeni hiyerarşi:
    // başlık → tek seferlik, ortalanmış "50+ Yıldır / Otomotiv Aftermarket
    // Deneyimi" güçlü deneyim ifadesi (artık kartların içinde tekrar
    // etmiyor) → yedi kartlık tek yönlü kayan bant (bkz. NedenDeltaRail).
    // Metinler bu turun editoryal taslağı — olduğu gibi kullanıldı, yeni
    // istatistik/sertifika/garanti iddiası eklenmedi.
    advantages: {
      eyebrow: "Tedarik Üstünlüğü",
      heading: "Neden Delta Oto Aksamı?",
      trust: { value: "50+", unit: "Yıldır", sub: "Otomotiv Aftermarket Deneyimi" },
      pause: "Duraklat",
      resume: "Devam Et",
      // `alt`: kart görselinin dile göre alternatif metni. Görsel şu an TEMSİLİ,
      // soyut bir illüstrasyon — metin bunu açıkça söyler ve Delta Oto'nun
      // gerçek deposu/personeli/portalı olduğunu ASLA iddia etmez (gerçek
      // fotoğraflar geldiğinde de "temsili" niteliği korunacak).
      items: {
        "stok": { title: "Stok", desc: "Geniş ürün portföyünü destekleyen güçlü stok yapısı.", alt: "" },
        "erisim": { title: "100+ Yedek Parça Markası", desc: "Bosch, Valeo, Kale ve Rapro dahil 100’ü aşkın markanın yedek parçalarını sunuyoruz.", alt: "" },
        "tek-muhatap": { title: "Tek Muhatap", desc: "Tedarik sürecinde tek iletişim noktası.", alt: "" },
        "guven": { title: "Güven", desc: "Parça referansından sevkiyata, siparişin her adımında doğruluğa verdiğimiz önem.", alt: "" },
        "deneyim": { title: "Deneyim", desc: "1976’dan beri edindiğimiz parça bilgisiyle aracınıza uygun referansı bulmanıza yardımcı oluyoruz.", alt: "" },
        "urun-cesitliligi": { title: "Ürün Çeşitliliği", desc: "Frenden süspansiyona, filtreden aydınlatmaya uzanan ürün yelpazesi.", alt: "" },
        "dijital-kolaylik": { title: "Dijital Kolaylık", desc: "Parçabul’dan stok, fiyat ve sipariş işlemlerine erişim.", alt: "" },
      } as Record<string, ReasonCopy>,
    },
    cta: {
      heading: "Bayi Portalına Giriş",
      body: "Anlık stok durumu, fiyat listesi ve sipariş yönetimi; Parçabul üzerinden 7/24 erişilebilir.",
      button: "Portala Giriş Yapın",
    },
  },
  en: {
    meta: {
      title: "Our Partners — 100+ Brands, One Roof | Delta Oto Aksamı",
      description: "Explore Delta’s genuine parts distribution in the Aegean region, aftermarket brands and product groups.",
    },
    hero: {
      eyebrow: "Product Portfolio · 100+ Brands",
      title: ["GLOBAL QUALITY,", "ONE ROOF"],
      body: "Explore our genuine parts distribution in the Aegean region and the brands we supply to the independent aftermarket.",
      cta: "Parçabul",
    },
    brandWall: {
      eyebrow: "Independent Aftermarket · IAM",
      heading: (n: number) => `${n} Brands Under One Roof`,
      desc: "Explore the local and international brands we supply for passenger cars and light commercial vehicles.",
      searchPlaceholder: "Search brands...",
      searchLabel: "Search brands",
      noResults: (q: string) => `No brands match "${q}".`,
      globalLabel: "Global Brands",
      domesticLabel: "Domestic Brands",
    },
    categories: {
      eyebrow: "Product Categories",
      heading: "End-to-End Category Coverage",
      countCategories: (n: number) => `${n} categories`,
      countFamilies: (n: number) => `${n} product families`,
      colFamily: "Product Family",
      colSubcategory: "Subcategory",
      itemsSuffix: (n: number) => `${n} categories`,
      relatedBrands: "Related Brands",
      brandsSuffix: (n: number) => `${n} brands`,
      viewInB2B: "View in Parçabul",
      prevFamily: "Previous product family",
      nextFamily: "Next product family",
      allFamilies: "All Families",
      allFamiliesTitle: "All Product Families",
      close: "Close",
    },
    advantages: {
      eyebrow: "Supply Advantage",
      heading: "Why Delta Oto Aksamı?",
      trust: { value: "50+", unit: "Years", sub: "Automotive Aftermarket Experience" },
      pause: "Pause",
      resume: "Resume",
      items: {
        "stok": { title: "Stock", desc: "Strong stock depth supporting a broad product portfolio.", alt: "" },
        "erisim": { title: "100+ Parts Brands", desc: "We supply parts from over 100 brands, including Bosch, Valeo, Kale and Rapro.", alt: "" },
        "tek-muhatap": { title: "One Point of Contact", desc: "A single point of contact throughout the supply process.", alt: "" },
        "guven": { title: "Trust", desc: "Attention to order accuracy, from the part reference through to dispatch.", alt: "" },
        "deneyim": { title: "Experience", desc: "We draw on parts knowledge built up since 1976 to help identify the right reference for your vehicle.", alt: "" },
        "urun-cesitliligi": { title: "Product Range", desc: "From braking and suspension to filters and lighting.", alt: "" },
        "dijital-kolaylik": { title: "Digital Convenience", desc: "Stock, pricing and order access through Parçabul.", alt: "" },
      } as Record<string, ReasonCopy>,
    },
    cta: {
      heading: "Dealer Portal Login",
      body: "Real-time stock availability, price lists and order management are accessible around the clock through Parçabul.",
      button: "Go to Portal",
    },
  },
} satisfies Record<Lang, any>;

function BrandGroup({ label, brands }: { label: string; brands: Brand[] }) {
  const reveal = useReveal();
  if (brands.length === 0) return null;
  return (
    <div ref={reveal} className="do-reveal">
      <div className="flex items-center gap-4 mb-7">
        <h3 className="text-xl font-black text-white tracking-tight">{label}</h3>
        <div className="flex-1 h-px bg-white/10" />
      </div>
      {/* Content/UX Pass 01 (§14, sonra Revizyon Turu): masaüstünde satır
          başına logo yoğunluğu kademeli artırılmıştı (lg 5→xl 6→2xl 7);
          bu turda gerçek "masaüstü" eşiği olan xl (1280px, header/nav'ın
          da kullandığı proje-geneli desktop kırılımı) ve üzerinde düz 8
          sütuna çıkarıldı. lg (1024-1279px, tablet-ish ara bölge) 6'da
          kaldı — 8 sütun orada kart boyutunu aşırı sıkıştırırdı. Mobil
          (4) ve sm (3) yoğunluğu DEĞİŞMEDİ. */}
      <div className="grid grid-cols-4 sm:grid-cols-3 lg:grid-cols-6 xl:grid-cols-8 2xl:grid-cols-8 gap-2.5 sm:gap-4">
        {brands.map((b) => (
          <BrandLogo key={b.slug} brand={b} size="wall" />
        ))}
      </div>
    </div>
  );
}

function CategoryBrandRefs({ category, brands }: { category: ProductCategory; brands: Brand[] }) {
  // Marka alanı bu modülün ana odağıdır: TÜM markalar alfabetik sırada
  // (tr locale, her iki dilde de tutarlı sıralama için sabit) tek seferde
  // açık gelir — expand/collapse YOK.
  const resolved = category.brandSlugs
    .map((slug) => brands.find((b) => b.slug === slug))
    .filter((b): b is Brand => Boolean(b))
    .sort((a, b) => a.name.localeCompare(b.name, "tr"));

  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-2.5">
      {resolved.map((b, i) => (
        <div key={b.slug} className="do-chip-in" style={{ animationDelay: `${Math.min(i, 14) * 20}ms` }}>
          <BrandLogo brand={b} size="gallery" />
        </div>
      ))}
    </div>
  );
}

// Kategori Gezgini (Category Explorer) — v4: GERÇEK 3 SÜTUNLU SOLDAN SAĞA AKIŞ
// (Content/UX Pass 01, §15-18). v3 (aile endeksi solda + sağda kategori
// matrisi/aktif doku ALT ALTA yığılmış) işlevsel olarak doğruydu ama tek bir
// "FAMILY → SUBCATEGORY → BRANDS" karar akışı hissi vermiyordu — kategori
// seçimi ile marka sonucu aynı dikey sütunda üst üste duruyordu. v4'te üç
// aşama artık GERÇEKTEN yan yana, tek bir çerçevenin (rounded-2xl border)
// içinde üç ayrı sütun: 1) Ürün Ailesi (~23%) 2) Alt Kategori (~27%)
// 3) Markalar (~50%, görsel olarak baskın kalmaya devam ediyor).
//
// Etkileşim mimarisi DEĞİŞMEDİ: hover'a bağlı bir seçim state'i YOK, seçim
// SADECE tıklamayla değişir (CLICK = commit). Tek doğruluk kaynağı
// `activeIdx` — `activeFamilyIdx` bundan TÜRETİLİR (find), ayrı bir state
// olarak tutulmaz. Varsayılan durum: family 01 / o ailenin ilk kategorisi
// (activeIdx=0) — kategori matrisi ilk render'da zaten dolu gelir. Bir
// aileye tıklamak o ailenin ilk kategorisini `setActiveIdx` ile commit eder;
// bu da bir TIKLAMA sonucudur, hover değil. Hover yalnızca ince bir önizleme
// ipucu (metin/zemin rengi, ince kenarlık) verir — ölçek/sıçrama/parıltı yok.
function CategoryExplorer({ categories, brands, lang, t }: { categories: ProductCategory[]; brands: Brand[]; lang: Lang; t: (typeof content)["tr"]["categories"] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  // Mobilde aile seçimi yalnızca alttaki kategori listesini FİLTRELER —
  // hangi kategorinin "seçili/kilitli" olduğuyla (activeIdx) ilgisi yoktur.
  const [mobileFamilyIdx, setMobileFamilyIdx] = useState(0);
  // <lg'de kategoriye dokunmak masaüstündeki gibi inline stage'i değiştirmenin
  // yanı sıra alttan açılan bir bottom-sheet gösterir — akıştan kopma
  // hissi yaratmaması için (masaüstünde stage zaten görünür durumda).
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  // "Tüm Aileler" sayfası — mobilde yatay çip şeridinin yerini alan ayrı bir
  // sheet; kategori detay sheet'inden bağımsız (ikisi asla aynı anda açık
  // olamaz, ayrı tetikleyicilerden açılırlar).
  const [mobileFamilySheetOpen, setMobileFamilySheetOpen] = useState(false);
  useEscapeKey(() => setMobileSheetOpen(false), mobileSheetOpen);
  useEscapeKey(() => setMobileFamilySheetOpen(false), mobileFamilySheetOpen);
  useEffect(() => {
    document.body.style.overflow = mobileSheetOpen || mobileFamilySheetOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileSheetOpen, mobileFamilySheetOpen]);

  const cn = (c: ProductCategory) => (lang === "en" ? c.nameEn : c.name);
  const cd = (c: ProductCategory) => (lang === "en" ? c.descriptionEn : c.description);

  // GÖRÜNTÜLENEN sıra: 01-08 aile hiyerarşisiyle TUTARLI, tek bir "display
  // order". categories.ts'teki PRODUCT_CATEGORIES'in kendi (Excel) satır
  // sırasına DOKUNULMADI — yalnızca bu bileşen, MACRO_FAMILIES sırasına göre
  // düzleştirilmiş bir sunum listesi (orderedCategories) türetiyor.
  const categoryByName = new Map(categories.map((c) => [c.name, c]));
  const orderedCategories = MACRO_FAMILIES.flatMap((f) =>
    f.categoryNames
      .map((name) => categoryByName.get(name))
      .filter((c): c is ProductCategory => c !== undefined),
  );
  const orderedIndexByName = new Map(orderedCategories.map((c, i) => [c.name, i]));
  const active = orderedCategories[activeIdx];

  const families = MACRO_FAMILIES.map((f) => ({
    label: f.label[lang],
    items: f.categoryNames
      .map((name) => orderedIndexByName.get(name))
      .filter((idx): idx is number => idx !== undefined)
      .map((idx) => ({ cat: orderedCategories[idx], idx })),
  }));
  const activeFamilyIdx = families.findIndex((f) => f.items.some((it) => it.idx === activeIdx));
  const activeFamily = families[activeFamilyIdx] ?? null;
  const mobileFamily = families[mobileFamilyIdx];

  // Bir aileye tıklamak o ailenin İLK kategorisini commit eder — bu da bir
  // tıklamanın doğrudan sonucudur (hover değil), sağ sütunun her zaman
  // geçerli bir kategori göstermesini sağlar.
  function selectFamily(fi: number) {
    const first = families[fi]?.items[0];
    if (first) setActiveIdx(first.idx);
  }
  function selectCategory(idx: number) {
    setActiveIdx(idx);
    setMobileSheetOpen(true);
  }
  function prevMobileFamily() {
    setMobileFamilyIdx((i) => (i - 1 + families.length) % families.length);
  }
  function nextMobileFamily() {
    setMobileFamilyIdx((i) => (i + 1) % families.length);
  }

  const reveal = useReveal();

  return (
    <div ref={reveal} className="do-reveal">
      {/* MASAÜSTÜ — üç sütun TEK bir çerçeve içinde, soldan sağa:
          1) Ürün Ailesi (~23%, 8 aile her zaman görünür) 2) Alt Kategori
          (~27%, seçili ailenin kategorileri, dikey liste) 3) Markalar
          (~50%, seçili kategorinin marka galerisi — görsel olarak baskın).
          Satırlar yalnızca düz CSS :hover ile kendi rengini değiştirir;
          seçim SADECE tıklamayla commit edilir. */}
      <div className="hidden lg:grid grid-cols-[23%_27%_50%] divide-x divide-slate-200 rounded-2xl border border-slate-200 bg-white overflow-hidden items-stretch">

        {/* SÜTUN 1 — Ürün Ailesi. Kart YOK, dashboard sidebar'ı değil, teknik
            bir katalog içindekiler sayfası hissi (büyük indeks numarası +
            ince ayraç + aile adı). Satırlar arasında bilerek `-mt-px` (1px)
            örtüşme var — bu görsel boşluk yaratmaz, tam tersi bir "hover
            flicker" hatasını önler: sınır artık kayan-noktalı bir
            karşılaştırmayla değil, sabit DOM boyama sırasıyla çözülür. */}
        <div className="do-index-list flex flex-col">
          <div className="px-4 pt-4 pb-2 shrink-0">
            <span className="text-[10.5px] font-bold uppercase tracking-[0.15em] text-slate-400">{t.colFamily}</span>
          </div>
          <div className="border-t border-slate-200 flex-1">
            {families.map((family, fi) => {
              const isActive = fi === activeFamilyIdx;
              return (
                <button
                  key={family.label}
                  type="button"
                  onClick={() => selectFamily(fi)}
                  aria-current={isActive}
                  className={`do-index-row group relative w-full flex items-start gap-3 py-3.5 px-4 text-left border-l-2 transition-colors duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] ${
                    fi > 0 ? "border-t border-slate-200 -mt-px" : ""
                  } ${
                    isActive
                      ? "do-index-row-active bg-[#1B3A8F] border-l-[#1B3A8F] focus-visible:outline-white"
                      : "border-l-transparent hover:border-l-[#1B3A8F]/40 hover:bg-[#1B3A8F]/[0.04] focus-visible:outline-[#1B3A8F]"
                  }`}
                >
                  <span className={`text-lg font-black tabular-nums w-6 shrink-0 pt-px transition-colors duration-150 ${
                    isActive ? "text-white" : "text-slate-300 group-hover:text-[#1B3A8F]"
                  }`}>
                    {String(fi + 1).padStart(2, "0")}
                  </span>
                  <span className={`flex-1 leading-snug transition-colors duration-150 ${
                    isActive ? "text-[13px] pt-[3px] text-white font-bold" : "text-[12.5px] pt-1 text-slate-600 font-semibold group-hover:text-[#1B3A8F]"
                  }`}>
                    {family.label}
                  </span>
                  <ChevronRight
                    className={`w-3.5 h-3.5 shrink-0 mt-1 transition-opacity duration-150 pointer-events-none ${
                      isActive ? "text-white opacity-100" : "text-[#1B3A8F]/70 opacity-0 group-hover:opacity-100"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* SÜTUN 2 — Alt Kategori. Seçili ailenin kategorileri, tek dikey
            liste (v3'teki 2 sütunlu matris DEĞİL — artık kendi dar ve
            adanmış sütunu var). Bir kategoriye tıklamak Sütun 3'ü hemen
            günceller. */}
        <div key={activeFamily?.label} className="do-fade-up flex flex-col min-w-0">
          <div className="px-4 pt-4 pb-2 shrink-0">
            <span className="text-[10.5px] font-bold uppercase tracking-[0.15em] text-[#1B3A8F] block truncate">{activeFamily?.label}</span>
            <span className="text-[10.5px] font-semibold text-slate-400">{t.itemsSuffix(activeFamily?.items.length ?? 0)}</span>
          </div>
          <div className="do-index-list border-t border-slate-200 flex-1">
            {activeFamily?.items.map(({ cat, idx }, i) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-current={isActive}
                  className={`do-index-row group w-full flex items-center gap-2.5 py-3 px-4 text-left border-l-2 transition-colors duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1B3A8F] ${
                    i > 0 ? "border-t border-slate-200 -mt-px" : ""
                  } ${
                    isActive ? "do-index-row-active border-l-[#1B3A8F] bg-[#1B3A8F]/[0.08]" : "border-l-transparent hover:bg-[#1B3A8F]/[0.05]"
                  }`}
                >
                  <cat.icon
                    className={`w-4 h-4 shrink-0 transition-colors duration-150 ${
                      isActive ? "text-[#1B3A8F]" : "text-slate-400 group-hover:text-[#1B3A8F]"
                    }`}
                    strokeWidth={1.75}
                  />
                  <span
                    className={`flex-1 min-w-0 text-[13px] leading-tight transition-colors duration-150 ${
                      isActive ? "text-[#1B3A8F] font-bold" : "text-slate-700 font-medium group-hover:text-[#1B3A8F]"
                    }`}
                  >
                    {cn(cat)}
                  </span>
                  {isActive ? (
                    <ChevronRight className="w-3.5 h-3.5 shrink-0 text-[#1B3A8F]" aria-hidden="true" />
                  ) : (
                    <ChevronRight
                      className="w-3.5 h-3.5 shrink-0 text-[#1B3A8F]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* SÜTUN 3 — Markalar. Modülün ANA odağı: kompakt kategori bilgisi
            üstte, altında TÜM markalar alfabetik ve tek seferde açık (bkz.
            CategoryBrandRefs). Diğer iki sütuna göre en geniş (~%50) ve en
            fazla nefes payına sahip sütun — görsel ağırlık burada. */}
        <div key={active.name} className="do-fade-up p-6 min-w-0">
          <div className="flex items-start justify-between gap-4 mb-5">
            <div className="min-w-0">
              <div className="w-9 h-9 rounded-lg bg-[#1B3A8F] flex items-center justify-center mb-3">
                <active.icon className="w-4 h-4 text-white" strokeWidth={1.75} />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#1B3A8F] block mb-1">
                {String(activeIdx + 1).padStart(2, "0")}/{String(orderedCategories.length).padStart(2, "0")}
              </span>
              <h3 className="text-base font-black text-slate-900 tracking-tight leading-tight mb-1.5">{cn(active)}</h3>
              <p className="text-slate-500 text-[12.5px] leading-relaxed max-w-md">{cd(active)}</p>
            </div>
          </div>
          <div className="flex items-baseline justify-between gap-4 flex-wrap mb-4 pt-4 border-t border-slate-100">
            <div className="flex items-baseline gap-2.5">
              <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-slate-400">{t.relatedBrands}</span>
              <span className="text-[11px] font-bold text-slate-400">{t.brandsSuffix(active.brandSlugs.length)}</span>
            </div>
            <a
              href="https://b2b.parcabul.com.tr/login.aspx"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white px-3 py-1.5 transition-colors hover:border-[#1B3A8F]/50 focus-visible:outline-offset-2"
            >
              <PortalLogo />
            </a>
          </div>
          <CategoryBrandRefs category={active} brands={brands} />
        </div>
      </div>

      {/* MOBİL — kendi modeli: kompakt "01/08" sayaç + önceki/sonraki +
          "Tüm Aileler" + filtrelenmiş kategori listesi (tıklama = seç + sheet
          aç) + marka grid'i sheet içinde. Masaüstü 3-sütununun sıkıştırılmış
          hali DEĞİL — adım adım akış (1. aile, 2. alt kategori, 3. markalar)
          korunuyor, yatay taşma yok, dokunma alanları geniş. */}
      <div className="lg:hidden">
        <div className="flex items-center gap-2 mb-3">
          <button
            type="button"
            onClick={prevMobileFamily}
            aria-label={t.prevFamily}
            className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center shrink-0 active:bg-slate-100 transition-colors"
          >
            <ChevronLeft className="w-4 h-4 text-slate-500" />
          </button>
          <div className="flex-1 min-w-0 text-center">
            <div className="text-[10px] font-bold text-[#1B3A8F] tabular-nums tracking-[0.1em]">
              {String(mobileFamilyIdx + 1).padStart(2, "0")} / {String(families.length).padStart(2, "0")}
            </div>
            <div className="text-[14.5px] font-black text-slate-900 leading-snug truncate px-1">{mobileFamily.label}</div>
          </div>
          <button
            type="button"
            onClick={nextMobileFamily}
            aria-label={t.nextFamily}
            className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center shrink-0 active:bg-slate-100 transition-colors"
          >
            <ChevronRight className="w-4 h-4 text-slate-500" />
          </button>
        </div>
        <button
          type="button"
          onClick={() => setMobileFamilySheetOpen(true)}
          className="w-full flex items-center justify-center gap-1.5 text-[12px] font-bold text-[#1B3A8F] py-2.5 mb-4 border-y border-slate-200 active:bg-slate-50 transition-colors"
        >
          {t.allFamilies}
          <ChevronDown className="w-3.5 h-3.5" />
        </button>
        <div className="text-[11px] font-bold uppercase tracking-[0.15em] text-slate-400 mb-1">
          {t.itemsSuffix(mobileFamily.items.length)}
        </div>
        {/* Masaüstü endeksiyle aynı editoryal dil: kutulu kart yerine ince
            ayraçlı liste — geniş dokunma alanı korunur. */}
        <div className="divide-y divide-slate-200 border-t border-slate-200">
          {mobileFamily.items.map(({ cat, idx }) => (
            <button
              key={cat.name}
              type="button"
              onClick={() => selectCategory(idx)}
              className="w-full flex items-center gap-3 py-3.5 text-left active:bg-slate-50 transition-colors"
            >
              <div className="w-9 h-9 rounded-lg bg-[#1B3A8F]/[0.08] flex items-center justify-center shrink-0">
                <cat.icon className="w-4 h-4 text-[#1B3A8F]" strokeWidth={1.75} />
              </div>
              <span className="flex-1 min-w-0 text-[13.5px] font-semibold text-slate-800">{cn(cat)}</span>
              <ChevronRight className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>

      {/* MOBİL "TÜM AİLELER" SHEET */}
      <div
        className={`lg:hidden fixed inset-0 z-[70] transition-opacity duration-300 ${
          mobileFamilySheetOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!mobileFamilySheetOpen}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileFamilySheetOpen(false)} />
        <div
          className={`absolute inset-x-0 bottom-0 max-h-[80vh] bg-white rounded-t-2xl shadow-2xl flex flex-col transition-transform duration-300 ${
            mobileFamilySheetOpen ? "translate-y-0" : "translate-y-full"
          }`}
          role="dialog"
          aria-modal="true"
          aria-label={t.allFamiliesTitle}
        >
          <div className="flex justify-center pt-3 pb-1 shrink-0" aria-hidden="true">
            <div className="w-10 h-1 rounded-full bg-slate-200" />
          </div>
          <div className="flex items-center justify-between gap-3 px-5 pb-3 border-b border-slate-100 shrink-0">
            <h3 className="text-[15px] font-black text-slate-900 tracking-tight">{t.allFamiliesTitle}</h3>
            <button
              type="button"
              onClick={() => setMobileFamilySheetOpen(false)}
              aria-label={t.close}
              className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="overflow-y-auto p-5 divide-y divide-slate-100">
            {families.map((family, fi) => {
              const isActive = fi === mobileFamilyIdx;
              return (
                <button
                  key={family.label}
                  type="button"
                  onClick={() => { setMobileFamilyIdx(fi); setMobileFamilySheetOpen(false); }}
                  aria-current={isActive}
                  className="w-full flex items-center gap-3.5 py-3.5 text-left active:bg-slate-50 transition-colors"
                >
                  <span className={`text-lg font-black tabular-nums w-7 shrink-0 ${isActive ? "text-[#1B3A8F]" : "text-slate-300"}`}>
                    {String(fi + 1).padStart(2, "0")}
                  </span>
                  <span className={`flex-1 min-w-0 text-[14px] leading-snug ${isActive ? "text-[#1B3A8F] font-bold" : "text-slate-700 font-semibold"}`}>
                    {family.label}
                  </span>
                  {isActive && <Check className="w-4 h-4 text-[#1B3A8F] shrink-0" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* MOBİL BOTTOM-SHEET — kategoriye dokununca alttan açılır */}
      <div
        className={`lg:hidden fixed inset-0 z-[70] transition-opacity duration-300 ${
          mobileSheetOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!mobileSheetOpen}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileSheetOpen(false)} />
        <div
          className={`absolute inset-x-0 bottom-0 max-h-[85vh] bg-white rounded-t-2xl shadow-2xl flex flex-col transition-transform duration-300 ${
            mobileSheetOpen ? "translate-y-0" : "translate-y-full"
          }`}
          role="dialog"
          aria-modal="true"
          aria-label={cn(active)}
        >
          <div className="flex justify-center pt-3 pb-1 shrink-0" aria-hidden="true">
            <div className="w-10 h-1 rounded-full bg-slate-200" />
          </div>
          <div className="flex items-center justify-between gap-3 px-5 pb-3 border-b border-slate-100 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#1B3A8F] flex items-center justify-center shrink-0">
                <active.icon className="w-5 h-5 text-white" strokeWidth={1.75} />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#1B3A8F] block truncate">
                  {String(activeIdx + 1).padStart(2, "0")} / {String(orderedCategories.length).padStart(2, "0")} · {activeFamily?.label}
                </span>
                <h3 className="text-[15px] font-black text-slate-900 tracking-tight leading-snug truncate">{cn(active)}</h3>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMobileSheetOpen(false)}
              aria-label={t.close}
              className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="overflow-y-auto p-5">
            <p className="text-slate-500 text-[13px] leading-relaxed mb-4">{cd(active)}</p>
            <div className="flex items-baseline justify-between gap-3 flex-wrap mb-3">
              <div className="flex items-baseline gap-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">{t.relatedBrands}</span>
                <span className="text-[10px] font-bold text-slate-400">{t.brandsSuffix(active.brandSlugs.length)}</span>
              </div>
              <a
                href="https://b2b.parcabul.com.tr/login.aspx"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white px-3 py-1.5 transition-colors hover:border-[#1B3A8F]/50 focus-visible:outline-offset-2"
              >
                <PortalLogo />
              </a>
            </div>
            <CategoryBrandRefs category={active} brands={brands} />
          </div>
        </div>
      </div>
    </div>
  );
}

type ReasonItem = { id: string; title: string; desc: string; image: string; alt: string; focalPoint: string };

/**
 * Neden Delta Oto — Tek Bant: Kariyer'in Yan Haklar bandıyla AYNI akış/
 * etkileşim MANTIĞI yeniden kullanılıyor (useMeasuredMarquee + hover/focus/
 * tap ile aç/kapa, duraklat-devam et kontrolü) — ama Kariyer'in kendi HR
 * fotoğraf planı/metni KOPYALANMADI (iki bant birbirinden bağımsız). Kart
 * görseli bugün kavrama özgü, temsili bir yerel SVG illüstrasyon
 * (bkz. REASON_META `image` notu); kalın başlık + hover/focus/tap ile
 * açılan kısa açıklama. Kendi bağımsız state'i var (openId/manualPaused
 * burada, Kariyer'inkiyle PAYLAŞILMIYOR) — Kariyer'in mobil kart ölçüleri
 * de dokunulmadı.
 *
 * Turu 6: açık kart artık INDEX değil kart `id`'siyle tutulur (kartlar
 * gizlenir/yeniden sıralanırsa açık kart başka bir kartla karışmaz) ve her
 * kartta `data-reason-id` var (id ↔ görsel/metin bağını doğrulamak için).
 */
function ReasonCard({
  item,
  isOpen,
  accessible,
  onOpen,
  onClose,
  onFocusOpen,
  setRef,
}: {
  item: ReasonItem;
  isOpen: boolean;
  accessible: boolean;
  onOpen: () => void;
  onClose: () => void;
  onFocusOpen?: () => void;
  setRef?: (el: HTMLButtonElement | null) => void;
}) {
  return (
    <button
      type="button"
      ref={setRef}
      data-reason-id={item.id}
      tabIndex={accessible ? 0 : -1}
      aria-hidden={accessible ? undefined : true}
      aria-expanded={accessible ? isOpen : undefined}
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
      onFocus={accessible ? onFocusOpen : undefined}
      onBlur={accessible ? onClose : undefined}
      onClick={onOpen}
      className="group relative shrink-0 w-[172px] h-[172px] sm:w-[260px] sm:h-[200px] lg:w-[300px] lg:h-[220px] rounded-2xl overflow-hidden text-left appearance-none cursor-pointer bg-[#0e1016] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7d9bea] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
    >
      <img
        src={item.image}
        alt={item.alt}
        aria-hidden="true"
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: item.focalPoint }}
      />
      <div aria-hidden="true" className={`absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent transition-opacity ${isOpen ? "opacity-100" : "opacity-90"}`} />
      <div className="relative h-full p-5 sm:p-6 flex flex-col justify-end">
        <h3
          className={`text-white font-black text-[17px] sm:text-[19px] lg:text-[21px] leading-snug transition-transform duration-300 ease-out ${
            isOpen ? "-translate-y-1" : ""
          }`}
        >
          {item.title}
        </h3>
        <div
          className={`grid transition-[grid-template-rows] duration-300 ease-out ${
            isOpen ? "grid-rows-[1fr] mt-2.5" : "grid-rows-[0fr] mt-0"
          }`}
        >
          <p className="overflow-hidden text-white/75 text-[12.5px] sm:text-[13px] leading-relaxed">{item.desc}</p>
        </div>
      </div>
    </button>
  );
}

/**
 * Tek yönlü sonsuz bant. Döngü mesafesi VARSAYILMAZ, ÖLÇÜLÜR: `useMeasuredMarquee`
 * ilk özgün kartla ikinci kopyanın ilk kartı arasındaki gerçek piksel
 * mesafesini (getBoundingClientRect) ölçer, ResizeObserver ile yeniden ölçer.
 *
 * Turu 6 — kopya sayısı ölçüme dayalı: eski "tam iki kopya" varsayımı
 * yalnızca görünür pencere ≤ döngü mesafesi (~2240px masaüstü) iken boşluksuz
 * kalırdı; çok geniş bir viewport'ta ya da az kartta sağda boşluk açılırdı.
 * Artık `copies = ceil(pencereGenişliği / döngüMesafesi) + 1` (en az 2) —
 * bant sola en fazla bir döngü mesafesi kaydığından (x ∈ (−D, 0]) toplam içerik
 * (copies − 1)·D ≥ pencere olmak zorunda. Hesap resize'da ve kart sayısı
 * değişince yeniden yapılır; kopya eklemek/çıkarmak ölçülen D'yi değiştirmez.
 *
 * Pürüzsüz birleşim: iz (track) soldan yalnızca kart ARALIĞI kadar (`pl` = gap)
 * boşluk taşır — böylece her kartın önünde bir boşluk vardır ve desen tam
 * D periyotlu olur. (Eski `px-4/6/8` sol dolgusu gap'ten büyüktü: sarma anında
 * önceki kopyanın son kartının 4–12px'lik ucu sol dolgu bölgesinde görünüp bir
 * karede yok oluyordu — "birleşim sıçraması".)
 *
 * Ekran okuyucu: yalnızca İLK kopya erişilebilir (özgün kartlar bir kez
 * okunur); diğer kopyalar `aria-hidden` + `tabIndex=-1` — tab hedefi yok.
 * Azaltılmış hareket: bant hiç hareket etmez, tüm özgün kartlar native yatay
 * kaydırılan statik bir satırdadır.
 */
function ReasonsRail({
  items,
  pauseLabel,
  resumeLabel,
}: {
  items: ReasonItem[];
  pauseLabel: string;
  resumeLabel: string;
}) {
  const reducedMotion = usePrefersReducedMotion();
  const count = items.length;
  const { cropRef, trackRef, setItemRef, setSeqBStart, setPaused, focusItemIntoView } = useMeasuredMarquee(count, 38);
  const [openId, setOpenId] = React.useState<string | null>(null);
  const [manualPaused, setManualPaused] = React.useState(false);
  const [copies, setCopies] = React.useState(2);
  const firstA = React.useRef<HTMLElement | null>(null);
  const firstB = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    setPaused(manualPaused || openId !== null);
  }, [manualPaused, openId, setPaused]);

  // Kanca (hook) ilk özgün kartı ve ikinci kopyanın ilk kartını kendi ölçümü
  // için tutuyor; aynı iki öğeyi kopya-sayısı hesabı için de burada tutuyoruz.
  const setFirstA = React.useCallback((el: HTMLElement | null) => { firstA.current = el; setItemRef[0]?.(el); }, [setItemRef]);
  const setFirstB = React.useCallback((el: HTMLElement | null) => { firstB.current = el; setSeqBStart(el); }, [setSeqBStart]);

  React.useLayoutEffect(() => {
    const crop = cropRef.current;
    if (!crop || reducedMotion) return;
    const update = () => {
      const a = firstA.current;
      const b = firstB.current;
      if (!a || !b) return;
      const loop = b.getBoundingClientRect().left - a.getBoundingClientRect().left;
      const view = crop.clientWidth;
      if (loop > 0 && view > 0) setCopies(Math.max(2, Math.ceil(view / loop) + 1));
    };
    update();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(update);
    ro.observe(crop);
    if (trackRef.current) ro.observe(trackRef.current);
    return () => ro.disconnect();
  }, [count, reducedMotion, cropRef, trackRef]);

  const close = (id: string) => setOpenId((cur) => (cur === id ? null : cur));

  if (reducedMotion) {
    return (
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex gap-3 sm:gap-5 overflow-x-auto pb-2 -mx-1 px-1">
          {items.map((item) => (
            <ReasonCard
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              accessible
              onOpen={() => setOpenId(item.id)}
              onClose={() => close(item.id)}
              onFocusOpen={() => setOpenId(item.id)}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-6 flex justify-end">
        <button
          type="button"
          onClick={() => setManualPaused((p) => !p)}
          aria-pressed={manualPaused}
          className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-[#1B3A8F] hover:text-[#2547B5] transition-colors rounded-full border border-slate-200 hover:border-[#1B3A8F]/30 px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B3A8F] focus-visible:ring-offset-2"
        >
          {manualPaused ? <Play className="w-3.5 h-3.5" strokeWidth={2} /> : <Pause className="w-3.5 h-3.5" strokeWidth={2} />}
          {manualPaused ? resumeLabel : pauseLabel}
        </button>
      </div>
      <div ref={cropRef} className="overflow-hidden">
        <div ref={trackRef} className="flex gap-3 sm:gap-5 pl-3 sm:pl-5 w-max">
          {Array.from({ length: copies }, (_, c) =>
            items.map((item, i) => (
              <ReasonCard
                key={`${c}-${item.id}`}
                item={item}
                isOpen={openId === item.id}
                accessible={c === 0}
                setRef={c === 0 ? (i === 0 ? setFirstA : setItemRef[i]) : c === 1 && i === 0 ? setFirstB : undefined}
                onOpen={() => setOpenId(item.id)}
                onClose={() => close(item.id)}
                onFocusOpen={c === 0 ? () => { setOpenId(item.id); focusItemIntoView(i); } : undefined}
              />
            )),
          )}
        </div>
      </div>
    </div>
  );
}

export function TedarikciPage() {
  const lang = useLang();
  const t = content[lang];
  useDocumentMeta(t.meta.title, t.meta.description);
  // The page is lazy-loaded, so the anchor can appear after native hash navigation.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: "instant" }));
    return () => cancelAnimationFrame(frame);
  }, [lang]);
  const [brandSearch, setBrandSearch] = useState("");
  const query = brandSearch.trim().toLowerCase();
  const supplierMatches = (b: Brand) => b.slug !== "spart" && b.slug !== "opar" && b.name.toLowerCase().includes(query);
  const filteredGlobal = GLOBAL_BRANDS.filter(supplierMatches);
  const filteredYerli = YERLI_BRANDS.filter(supplierMatches);
  const noBrandResults = filteredGlobal.length === 0 && filteredYerli.length === 0;
  const reveal = useReveal();
  // REASON_META (yapısal: id/order/published/image/focalPoint) + content.*.
  // advantages.items (dile göre title/desc/alt) `id` üzerinden birleşir —
  // index eşlemesi YOK (bkz. REASON_META üstündeki not ve src/lib/join-by-id.ts):
  // `order`'a göre sıralanır, `published: false` olanlar banda hiç gitmez,
  // her kartın görseli/başlığı/açıklaması hangi konumda olursa olsun aynı
  // id'den gelir.
  const REASONS = joinById(REASON_META, t.advantages.items);

  return (
    <div className="do-site bg-white min-h-screen">
      <SiteHeader />

      {/* HERO — mobilde min-h + py kısaltıldı (kategori bölümüne erişim
          gecikmesin diye); lg+'da (masaüstü) birebir korunuyor. */}
      <section className="relative min-h-[400px] lg:min-h-[560px] flex items-center text-white overflow-hidden bg-[#0e1016]">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80"
            alt=""
            className="w-full h-full object-cover opacity-25"
            style={{ objectPosition: "center 50%" }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0e1016] via-[#0e1016]/80 to-[#0e1016]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0e1016] via-transparent to-transparent" />
        </div>
        <div className="absolute inset-0 do-grid-bg opacity-40" />
        <div className="absolute left-0 top-0 w-[3px] h-full bg-gradient-to-b from-transparent via-[#1B3A8F] to-transparent opacity-60" />

        <div className="w-full max-w-7xl mx-auto px-6 lg:px-8 relative z-10 py-10 lg:py-28">
          <div ref={reveal} className="do-reveal flex items-center gap-3 mb-5 lg:mb-7">
            <div className="w-8 h-[2px] bg-[#4d74d6]" />
            <span className="text-[#7d9bea] text-xs font-bold uppercase tracking-[0.3em]">{t.hero.eyebrow}</span>
          </div>
          <h1 ref={reveal} className="do-reveal do-d1 text-4xl sm:text-5xl md:text-6xl lg:text-[72px] font-black leading-[1.05] tracking-[-0.02em] mb-4 lg:mb-6">
            <span className="do-hero-line">{t.hero.title[0]}</span><br />
            <span className="text-[#7d9bea]">{t.hero.title[1]}</span>
          </h1>
          <p ref={reveal} className="do-reveal do-d2 text-[17px] text-gray-300 leading-[1.8] max-w-2xl mb-6 lg:mb-10 font-light">
            {t.hero.body}
          </p>
          <a
            ref={reveal}
            href="https://b2b.parcabul.com.tr/login.aspx"
            target="_blank"
            rel="noopener noreferrer"
            className="do-reveal do-d3 inline-flex min-h-11 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white px-3 py-1.5 transition-colors hover:border-[#1B3A8F]/50 focus-visible:outline-offset-2"
          >
            <PortalLogo />
          </a>
        </div>
      </section>

      <nav aria-label={lang === "tr" ? "İş Ortaklarımız bölümleri" : "Partner sections"} className="border-b border-slate-200">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-x-8 gap-y-3 px-6 py-4 text-sm font-semibold text-[#1B3A8F] lg:px-8">
          <a href="#neden-delta">{t.advantages.heading}</a>
          <a href="#orijinal-parca">{lang === "tr" ? "Orijinal Parça Dağıtımı · OES" : "Genuine Parts Distribution · OES"}</a>
          <a href="#tedarikci-markalar">{lang === "tr" ? "Yedek Parça Markalarımız" : "Our Parts Brands"}</a>
          <a href="#spart">{lang === "tr" ? "Markamız SPART" : "Our Brand SPART"}</a>
        </div>
      </nav>
      {/* NEDEN DELTA OTO — white. Tur 3 Yeniden Kurulum: eski 4 sütunlu
          eşit-grid (50+ güven bloğu + 3 madde yan yana) TAMAMEN kaldırıldı.
          Yeni hiyerarşi yukarıdan aşağıya: başlık → tek seferlik, ortalanmış
          "50+ Yıldır / Otomotiv Aftermarket Deneyimi" güçlü deneyim ifadesi
          (artık dar bir ilk-sütun kutusuna sıkışmıyor, section'ın tam
          genişliğini kullanıyor) → yedi kartlık tek yönlü kayan bant (bkz.
          ReasonsRail — Kariyer'in Yan Haklar bant MANTIĞI yeniden kullanıldı,
          fotoğraf/metin içeriği değil). "50+" yalnızca burada bir kez
          geçiyor, kartların hiçbirinde tekrar etmiyor. */}
      <section id="neden-delta" className="scroll-mt-28 bg-white py-20 md:py-24 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div ref={reveal} className="do-reveal mb-10 md:mb-14 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#1B3A8F]">{t.advantages.eyebrow}</span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mt-2 tracking-tight">{t.advantages.heading}</h2>
          </div>
          {/* "50+" baskın vurgu, "Yıldır" ona ORANTILI (em birimiyle ana
              rakamın font-size'ına bağlı — her breakpoint'te otomatik doğru
              oran, ayrı sm/md/lg sınıfı tekrarına gerek yok). whitespace-nowrap:
              320px'te bile ölçümle doğrulandı ("50+ Yıldır" ~221px < 272px
              kullanılabilir genişlik) — iki sözcük ASLA satır arasında
              bölünmüyor, "tek anlamsal birim" kısıtı garanti altında. */}
          <div ref={reveal} className="do-reveal do-d1 text-center mb-14 md:mb-20">
            <div className="whitespace-nowrap text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight leading-none">
              <span className="text-[#1B3A8F]">{t.advantages.trust.value}</span>{" "}
              <span className="text-slate-900 text-[0.46em]">{t.advantages.trust.unit}</span>
            </div>
            <p className="mt-4 sm:mt-5 text-xl sm:text-2xl md:text-3xl font-bold text-slate-700 tracking-tight text-center">
              {t.advantages.trust.sub}
            </p>
          </div>
        </div>
        <ReasonsRail items={REASONS} pauseLabel={t.advantages.pause} resumeLabel={t.advantages.resume} />
      </section>

      <section id="orijinal-parca" aria-labelledby="oes-heading" className="scroll-mt-28 border-y border-slate-200 bg-[#f6f8fb]">
        <div className="mx-auto max-w-7xl px-6 py-12 md:py-16 lg:px-8">
          <div className="mb-7 md:mb-9">
            <p className="mb-2 text-xs font-bold uppercase tracking-[.24em] text-[#1B3A8F]">{lang === "tr" ? "OES · Ege Bölgesi" : "OES · Aegean Region"}</p>
            <h2 id="oes-heading" className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl">{lang === "tr" ? "Orijinal Yedek Parça Dağıtımı" : "Genuine Parts Distribution"}</h2>
          </div>
          <div className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white lg:grid-cols-[1.02fr_1fr]">
            <figure className="relative isolate min-h-52 overflow-hidden bg-[#102346] lg:min-h-80">
              <img src="/images/operations-izmir-interior.webp" alt={lang === "tr" ? "İzmir depomuzun rafları ve OPAR bayrakları" : "Warehouse racks and OPAR banners at our İzmir center"} className="absolute inset-0 -z-20 h-full w-full object-cover object-center" loading="lazy" />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07162e]/95 via-transparent to-transparent" />
              <figcaption className="absolute inset-x-6 bottom-5 text-white md:inset-x-8 md:bottom-7">
                <span className="text-xs font-semibold tracking-widest text-white/90">Kemalpaşa, İzmir</span>
                <strong className="mt-1 block text-2xl font-bold tracking-tight">{lang === "tr" ? "İzmir Dağıtım Merkezi" : "İzmir Distribution Center"}</strong>
              </figcaption>
            </figure>
            <div className="divide-y divide-slate-200 px-6 lg:px-8">
              {PARTS_PARTNERSHIPS.map(p => (
                <article key={p.id} id={p.id} className="scroll-mt-28 py-6 md:py-7">
                  <img src={p.logo} alt={p.name} className={p.id === "opar" ? "mb-3 h-7 w-auto" : "mb-2 h-auto w-28"} loading="lazy" />
                  <h3 className="text-xl font-bold leading-snug tracking-tight text-[#11264f]">{p.heading[lang]}</h3>
                  <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-slate-600">{p.detail[lang]}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="tedarikci-markalar" className="scroll-mt-28 relative bg-[#1B3A8F] py-10 md:py-24 border-b border-white/[0.06] overflow-hidden">
        <div className="absolute inset-0 do-grid-bg opacity-25" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div ref={reveal} className="do-reveal mb-8 lg:mb-14 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#7d9bea]">{t.brandWall.eyebrow}</span>
              <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight mt-2">{lang === "tr" ? "Yedek Parça Markalarımız" : "Our Parts Brands"}</h2>
              <p className="text-white/45 text-[14px] max-w-xl mt-3 leading-relaxed">{t.brandWall.desc}</p>
            </div>
            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none" />
              <input
                type="text"
                value={brandSearch}
                onChange={(e) => setBrandSearch(e.target.value)}
                placeholder={t.brandWall.searchPlaceholder}
                aria-label={t.brandWall.searchLabel}
                className="w-full bg-white/[0.08] border border-white/15 rounded-lg pl-11 pr-4 py-3 text-[14px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#7d9bea]/60 focus:bg-white/[0.12] transition-colors"
              />
            </div>
          </div>

          {noBrandResults ? (
            <p className="text-white/50 text-[14px] py-16 text-center">{t.brandWall.noResults(brandSearch)}</p>
          ) : (
            <div className="space-y-8 lg:space-y-16">
              <BrandGroup label={t.brandWall.globalLabel} brands={filteredGlobal} />
              <BrandGroup label={t.brandWall.domesticLabel} brands={filteredYerli} />
            </div>
          )}
        </div>
      </section>

      {/* KATEGORİLER — light, Excel Ürün Grupları'na göre 23 kategori. */}
      <section className="bg-[#f8fafc] py-10 lg:py-12 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div ref={reveal} className="do-reveal flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 mb-6 lg:mb-7">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#1B3A8F]">{t.categories.eyebrow}</span>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 mt-1 tracking-tight">{t.categories.heading}</h2>
            </div>
            <div className="flex items-baseline gap-2.5">
              <span className="text-[13px] font-bold text-slate-500">{t.categories.countCategories(PRODUCT_CATEGORIES.length)}</span>
              <span className="w-1 h-1 rounded-full bg-slate-300" aria-hidden="true" />
              <span className="text-[13px] font-bold text-slate-500">{t.categories.countFamilies(MACRO_FAMILIES.length)}</span>
            </div>
          </div>
          <CategoryExplorer categories={PRODUCT_CATEGORIES} brands={CLASSIFIED_BRANDS} lang={lang} t={t.categories} />
        </div>
      </section>

      <section id="spart" className="scroll-mt-28 border-y border-slate-200 bg-white">
        <a href={SPART_WEBSITE_URL} className="group mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-8 lg:px-8">
          <h2 className="flex items-center gap-4 text-lg font-bold text-[#11264f]">
            <img src="/images/spart/logo.webp" alt="SPART" className="h-10 w-auto" />
            {lang === "tr" ? "Kendi yedek parça markamız" : "Our own parts brand"}
          </h2>
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B3A8F] underline underline-offset-4">{lang === "tr" ? "SPART web sitesini ziyaret edin" : "Visit the SPART website"}<ChevronRight aria-hidden="true" className="size-4" /></span>
        </a>
      </section>

      {/* CTA — navy */}
      <section className="relative bg-[#1B3A8F] text-white py-20 overflow-hidden">
        <div className="absolute inset-0 do-grid-bg opacity-20" />
        <div ref={reveal} className="do-reveal max-w-7xl mx-auto px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4">{t.cta.heading}</h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto text-[16px] font-light">{t.cta.body}</p>
          <a
            href="https://b2b.parcabul.com.tr/login.aspx"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white px-3 py-1.5 transition-colors hover:border-[#1B3A8F]/50 focus-visible:outline-offset-2"
          >
            <PortalLogo />
          </a>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
