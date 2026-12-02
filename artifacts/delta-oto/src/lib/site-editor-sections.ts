import { companyDefaults, navigationDefaults, visualDefaults } from "./site-settings";
import { newRepresentative, representativeDefaults } from "./site-representatives";
import { brandDefaults, newBrand, productGroupDefaults } from "./site-catalog";

export const editorSections = [
  { id: "home", label: "Ana Sayfa", load: () => import("@/components/LandingPage").then(module => module.content), path: "/" },
  { id: "about", label: "Hakkımızda", load: () => import("@/pages/HakkimizdaPage").then(module => module.content), path: "/hakkimizda" },
  { id: "partners", label: "İş Ortaklarımız", load: () => import("@/pages/TedarikciPage").then(module => module.content), path: "/tedarikciler" },
  { id: "operations", label: "Operasyon ve Lojistik", load: () => import("@/pages/OperasyonPage").then(module => module.content), path: "/operasyon" },
  { id: "careers", label: "Kariyer", load: () => import("@/pages/KariyerPage").then(module => module.content), path: "/kariyer" },
  { id: "contact", label: "İletişim Sayfası", load: () => import("@/pages/IletisimPage").then(module => module.content), path: "/iletisim" },
  { id: "news", label: "Haberler Sayfası", load: () => import("@/pages/MedyaPage").then(module => module.newsDefaults), path: "/haberler" },
  { id: "newsArchive", label: "Mevcut Haberler", load: () => import("@/lib/agenda").then(module => module.AGENDA_ITEMS), path: "/haberler" },
  { id: "spart", label: "SPART", load: () => import("@/pages/SpartPage").then(module => module.spartDefaults), path: "/spart" },
  { id: "privacy", label: "Gizlilik", load: () => import("@/pages/GizlilikPolitikasiPage").then(module => module.content), path: "/gizlilik-politikasi" },
  { id: "cookies", label: "Çerezler", load: () => import("@/pages/CerezPolitikasiPage").then(module => module.content), path: "/cerez-politikasi" },
  { id: "kvkk", label: "İletişim Verileri", load: () => import("@/pages/KvkkAydinlatmaMetniPage").then(module => module.content), path: "/kvkk-aydinlatma-metni" },
  { id: "navigation", label: "Menü", load: async () => navigationDefaults },
  { id: "footer", label: "Alt Bilgi", load: () => import("@/components/shared/SiteFooter").then(module => module.footerDefaults) },
  { id: "visuals", label: "Site Görselleri", load: async () => visualDefaults },
  { id: "company", label: "Şirket ve İletişim Bilgileri", load: async () => companyDefaults },
  { id: "representatives", label: "Satış Temsilcileri", template: newRepresentative, load: async () => representativeDefaults, hint: "İlleri plaka numarasıyla, virgülle ayırarak girin. İstanbul yakası için Avrupa veya Anadolu yazın." },
  { id: "brands", label: "Markalar", template: newBrand, load: async () => brandDefaults },
  { id: "productGroups", label: "Ürün Grupları", load: async () => productGroupDefaults, hint: "Markalar alanına marka kayıtlarının adres adlarını virgülle ayırarak girin. Örneğin opar, marelli, ufifilters." },
  { id: "announcement", label: "Duyuru Penceresi", load: () => import("@/components/shared/SiteAnnouncement").then(module => module.announcementDefaults), hint: "Başlangıç ve bitişi saat dilimiyle yazın. Örnek: 2026-12-31T18:00:00+03:00." },
] as const;

const labels: Record<string, string> = {
  tr: "Türkçe", en: "İngilizce", title: "Başlık", heading: "Başlık", summary: "Özet",
  description: "Açıklama", body: "Metin", name: "Ad", meta: "Arama Motoru", hero: "Üst Alan",
  hrPurpose: "İK Vizyonumuz ve Misyonumuz", vision: "Vizyon", mission: "Misyon", desc: "Açıklama",
  companyName: "Şirket Unvanı", logoUrl: "Logo URL’si", address: "Merkez Adres",
  phone: "Telefon", fax: "Faks", email: "E-posta", portalUrl: "Parçabul Adresi",
  izmirAddress: "İzmir Adresi", izmirDirectionsUrl: "İzmir Yol Tarifi",
  izmirWeekdays: "İzmir Hafta İçi Saatleri", izmirSaturday: "İzmir Cumartesi Saatleri",
  izmirSunday: "İzmir Pazar", provinces: "İller", channel: "Kanal", side: "İstanbul Yakası",
  general: "Genel Satış", visible: "Görünür", photoUrl: "Fotoğraf URL’si", website: "Web Sitesi",
  homeHeroFacility: "Ana Sayfa Slayt 1", homeHero: "Ana Sayfa Slayt 2", homeHeroGebze: "Ana Sayfa Slayt 3", homeHeroIzmir: "Ana Sayfa Slayt 4", headerLogo: "Menü Logosu", aboutHero: "Hakkımızda Üst Görseli", aboutDepot: "Hakkımızda Depo Görseli", operationsHero: "Operasyon Üst Görseli", careersHero: "Kariyer Üst Görseli", contactHero: "İletişim Üst Görseli", portalLogo: "Parçabul Logosu", spartLogo: "SPART Logosu", spartHero: "SPART Üst Görseli", spartFilters: "SPART Filtre Görseli", market: "Pazar (yerli veya global)", new: "Yeni Kayıt", brands: "Marka Adres Adları", enabled: "Etkin", startsAt: "Başlangıç", endsAt: "Bitiş", message: "Mesaj",
};

export function fieldLabel(path: string) {
  return path.split(".").map(part => labels[part] ?? ( /^\d+$/.test(part) ? String(Number(part) + 1) :
    part.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[-_]/g, " ") )).join(" / ");
}
