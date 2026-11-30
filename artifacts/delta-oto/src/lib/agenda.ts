import type { Lang } from "@/lib/i18n";

// GÜNDEM — TEK doğruluk kaynağı. Eskiden LandingPage.tsx içinde
// content.agenda.card1/card2 olarak yaşayan iki gerçek gelişim burada
// merkezi bir listeye taşındı (Sitewide Editorial/Art Direction Turu, §5-10)
// — Anasayfa'daki önizleme VE Hakkımızda'daki tam Gündem bölümü artık AYNI
// veriyi okuyor, kopya içerik yok. Sıra ÖNEMLİDİR: dizi en-yeniden-en-eskiye
// sıralı tutulur (sort alanı eklemeden index-tabanlı "en son N öğe" seçimini
// basit tutmak için) — yeni bir gelişim eklenirken dizinin BAŞINA eklenir.
//
// sourceType "social" alanı, ileride onaylı bir LinkedIn/Instagram
// paylaşımı eklenmek istendiğinde kullanılmak üzere MİMARİ olarak
// destekleniyor (bkz. GundemCard bileşenindeki platform ikonu/harici link
// dalı) — şu an hiçbir öğe bu türde değil, uydurma bir sosyal medya
// gönderisi EKLENMEDİ. Yalnızca zaten doğrulanmış iki "article" öğesi var.
export interface AgendaItem {
  slug: string;
  date: Record<Lang, string>;
  category: Record<Lang, string>;
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  body: Record<Lang, string[]>;
  sourceType: "article" | "social";
  sourceUrl?: string;
  platform?: "linkedin" | "instagram";
  featured: boolean;
}

export const AGENDA_ITEMS: AgendaItem[] = [
  {
    slug: "opar-ege-bolge-bayiligi",
    date: { tr: "Nisan 2026", en: "April 2026" },
    category: { tr: "Yeni Operasyon", en: "New Operation" },
    title: {
      tr: "Opar Ege Bölge Bayiliği Süreci Başladı",
      en: "Opar Aegean Regional Dealership Process Begins",
    },
    summary: {
      tr: "Nisan 2026’da Opar Ege Bölge Bayiliği süreci başladı. Bayilik, İzmir merkezli bölgesel dağıtım ağımızı destekliyor.",
      en: "The Opar Aegean Regional Dealership process began in April 2026. The dealership supports our İzmir-based regional distribution network.",
    },
    body: {
      tr: [
        "Nisan 2026’da Opar Ege Bölge Bayiliği süreci başladı. Bayilik, İzmir merkezli bölgesel dağıtım ağımızı destekliyor.",
      ],
      en: [
        "The Opar Aegean Regional Dealership process began in April 2026. The dealership supports our İzmir-based regional distribution network.",
      ],
    },
    sourceType: "article",
    featured: true,
  },
  {
    slug: "dubai-o2o-tedarikci-gunleri",
    date: { tr: "2025 · Dubai", en: "2025 · Dubai" },
    category: { tr: "Küresel Zirve", en: "Global Summit" },
    title: {
      tr: "GROUPAUTO International Kongresi · Dubai 2025",
      en: "GROUPAUTO International Congress · Dubai 2025",
    },
    summary: {
      tr: "GROUPAUTO Türkiye, Dubai’de düzenlenen uluslararası kongrede yedek parça üreticileriyle birebir görüşmeler gerçekleştirdi.",
      en: "GROUPAUTO Türkiye met with spare parts manufacturers at the international congress in Dubai.",
    },
    body: {
      tr: [
        "7–9 Ekim 2025’te Dubai’de düzenlenen GROUPAUTO International Kongresi’nde otomotiv satış sonrası sektörünün temsilcileri bir araya geldi. GROUPAUTO Türkiye, etkinlik kapsamında uluslararası yedek parça üreticileriyle birebir görüşmeler gerçekleştirdi.",
      ],
      en: [
        "Automotive aftermarket representatives gathered for the GROUPAUTO International Congress in Dubai on 7–9 October 2025. GROUPAUTO Türkiye held one-to-one meetings with international spare parts manufacturers during the event.",
      ],
    },
    sourceType: "article",
    sourceUrl: "https://www.linkedin.com/posts/group-auto-turkey_g%C3%BCc%C3%BCm%C3%BCzberaberli%C4%9Fimizbirliktegelece%C4%9Fe-drivingtotomorrow-activity-7382805092355190784-uePD",
    featured: false,
  },
];

export function agendaItemBySlug(slug: string): AgendaItem | undefined {
  return AGENDA_ITEMS.find((item) => item.slug === slug);
}

/** Anasayfa önizlemesi: en yeni N öğe (dizi zaten en-yeniden-en-eskiye sıralı). */
export function latestAgendaItems(count: number): AgendaItem[] {
  return AGENDA_ITEMS.slice(0, count);
}
