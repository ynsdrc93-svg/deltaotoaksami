import { useSiteCopy } from "./site-content";
import { GENERAL_CONTACT } from "./representatives";
import type { RouteKey, Lang } from "./i18n";

export const companyDefaults = {
  ...GENERAL_CONTACT,
  portalUrl: "https://b2b.parcabul.com.tr/login.aspx",
  logoUrl: "/images/delta-oto-mottolu.svg",
  izmirAddress: "Kızılüzüm Caddesi, Kızılüzüm, Kırovası Kümeevler 12/1, 35730 Kemalpaşa/İzmir",
  izmirDirectionsUrl: "https://www.google.com/maps/dir/?api=1&destination=38.4463986%2C27.3819818",
  izmirWeekdays: "08:30–18:00",
  izmirSaturday: "09:00–14:00",
  izmirSunday: { tr: "Pazar kapalı", en: "Closed on Sunday" },
};

export function useCompany() {
  const company = useSiteCopy("company", companyDefaults);
  if (company.logoUrl === "/images/delta-oto-logo-classic.webp" || company.logoUrl === "/images/delta-oto-header-logo.webp") {
    return { ...company, logoUrl: companyDefaults.logoUrl };
  }
  return company;
}

export function phoneUrl(phone: string) {
  const digits = phone.replace(/[^0-9]/g, "");
  return `tel:+${digits.startsWith("90") ? digits : "90" + digits.replace(/^0/, "")}`;
}

type NavKey = Extract<RouteKey, "about" | "partners" | "operations" | "careers" | "news" | "contact">;
export const navigationDefaults: { key: NavKey; label: Record<Lang, string> }[] = [
  { key: "about", label: { tr: "Hakkımızda", en: "About Us" } },
  { key: "partners", label: { tr: "İş Ortaklarımız", en: "Partners" } },
  { key: "operations", label: { tr: "Operasyon ve Lojistik", en: "Operations & Logistics" } },
  { key: "careers", label: { tr: "Kariyer", en: "Careers" } },
  { key: "news", label: { tr: "Haberler", en: "News" } },
  { key: "contact", label: { tr: "İletişim", en: "Contact" } },
];

export const visualDefaults = {
  homeHeroFacility: "/images/delta-oto-hero-facility.webp",
  homeHero: "/images/hero-aftermarket-parts.webp",
  homeHeroGebze: "/images/hero-aftermarket-selection.webp",
  homeHeroIzmir: "/images/hero-aftermarket-application.webp",
  aboutHero: "/images/delta-oto-hero.png",
  aboutDepot: "/images/delta-oto-depot.jpg",
  operationsHero: "/images/delta-oto-hero-facility.webp",
  careersHero: "/images/kariyer-hero-team.webp",
  contactHero: "/images/iletisim-hero-bosphorus.webp",
  portalLogo: "/images/parcabul-logo.png",
  spartLogo: "/images/spart/logo.webp",
};

export function useVisuals() {
  return useSiteCopy("visuals", visualDefaults);
}
