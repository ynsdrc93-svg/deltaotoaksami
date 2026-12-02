export const SPART_WEBSITE_URL = "https://spartauto.replit.app/";

export type BrandOrigin = "yerli" | "global";

export interface Brand {
  slug: string;
  name: string;
  website?: string;
  logoUrl?: string;

  origin?: BrandOrigin;

  hasVerifiedLogo: boolean;
  /** Dosya uzantısı — /images/brands/{slug}.{logoFormat}. Belirtilmezse "png" varsayılır.
   * "webp" —, retina-safe boyutta optimize edilmiş raster logo. */
  logoFormat?: "png" | "svg" | "webp";
  /** "dark" ise logo yalnızca beyaz/açık renkli çizim içerir (şeffaf zeminde
   * görünmez) — koyu kart zemininde gösterilmesi gerekir. Belirtilmezse "light". */
  logoBackground?: "light" | "dark";

  logoScale?: number;
}

export const CLASSIFIED_BRANDS: Brand[] = [
  { slug: "behr", name: "Behr", website: "https://www.mahle-aftermarket.com/eu/en/corporate-info/our-brands/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "beru", name: "Beru", origin: "global", hasVerifiedLogo: true, logoFormat: "webp", logoScale: 1.1 },
  { slug: "blueprint", name: "Blue Print", website: "https://www.blue-print.com/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp", logoScale: 1.15 },
  { slug: "borgwarner", name: "BorgWarner", website: "https://www.borgwarner.com/aftermarket", origin: "global", hasVerifiedLogo: true, logoFormat: "webp", logoScale: 1.15 },
  { slug: "bosch", name: "Bosch", website: "https://www.boschaftermarket.com/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "brembo", name: "Brembo", website: "https://www.brembo.com/en", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "cargo", name: "HC-Cargo", website: "https://hc-cargo.com/gb/en", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "champion", name: "Champion", website: "https://www.championautoparts.com/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "contitech", name: "ContiTech", website: "https://www.continental-engineparts.com/eu/Aftermarket", origin: "global", hasVerifiedLogo: true, logoFormat: "webp", logoScale: 1.15 },
  { slug: "corteco", name: "Corteco", website: "https://www.corteco.com/tr/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "dayco", name: "Dayco", website: "https://www.daycoparts.com/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "delphi", name: "Delphi", website: "https://www.delphiautoparts.com/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "denso", name: "Denso", website: "https://www.denso.com/tr/tr/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "dolz", name: "Dolz", website: "https://www.idolz.com/en/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "elring", name: "Elring", website: "https://www.elring.us/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp", logoScale: 1.3 },
  { slug: "era", name: "ERA Benelux", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "fag", name: "FAG", website: "https://vehiclelifetimesolutions.schaeffler.com.tr/tr/catalog", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "febi", name: "febi bilstein", website: "https://www.febi.com/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp", logoScale: 1.1 },
  { slug: "ferodo", name: "Ferodo", website: "https://www.ferodo.com/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp", logoScale: 1.1 },
  { slug: "filtron", name: "Filtron", website: "https://filtron.eu/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "frendi", name: "Frendi", origin: "yerli", hasVerifiedLogo: true, logoFormat: "webp", logoScale: 1.3 },
  { slug: "gates", name: "Gates", website: "https://www.gates.com/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "gkn", name: "GKN", website: "https://www.gknautomotive.com/en/aftermarket/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "hlmando", name: "HL Mando", website: "https://hlmandoaftermarket.com/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp", logoScale: 1.15 },
  { slug: "hattat", name: "Hattat", website: "https://www.hattatotomotiv.com.tr/", origin: "yerli", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "hella", name: "Hella", website: "https://www.hella.com/hella-si/en/Aftermarket-245.html", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "henkel", name: "Henkel", website: "https://www.henkel-adhesives.com/us/en/industries/automotive/automotive-aftermarket.html", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "ina", name: "INA", website: "https://vehiclelifetimesolutions.schaeffler.com.tr/tr/catalog", origin: "global", hasVerifiedLogo: true, logoFormat: "webp", logoScale: 1.3 },
  { slug: "ioto", name: "IOTO", origin: "yerli", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "kale", name: "Kale", website: "https://www.kaleoto.com.tr/", origin: "yerli", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "kingpiston", name: "King Piston", website: "https://www.kingpistons.com/", origin: "yerli", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "lemforder", name: "Lemförder", website: "https://aftermarket.zf.com/en/aftermarket-portal/our-brands/lemfoerder/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp", logoScale: 1.1 },
  { slug: "liquimoly", name: "Liqui Moly", website: "https://www.liqui-moly.com/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "luk", name: "LuK", website: "https://vehiclelifetimesolutions.schaeffler.com.tr/tr/catalog", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "mahle", name: "Mahle", website: "https://www.mahle-aftermarket.com/eu/en/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp", logoScale: 1.1 },
  { slug: "mannfilter", name: "Mann-Filter", website: "https://www.mann-filter.com/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "monroe", name: "Monroe", website: "https://www.monroe.com/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp", logoScale: 1.1 },
  { slug: "ngk", name: "NGK", website: "https://www.ngkntk.com/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp", logoScale: 1.3 },
  { slug: "nrf", name: "NRF", website: "https://www.nrf.eu/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "optima", name: "Optima", origin: "yerli", hasVerifiedLogo: true, logoFormat: "svg", logoScale: 1.3 },
  { slug: "osram", name: "Osram", website: "https://www.osram.com/am/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "purflux", name: "Purflux Group", website: "https://purfluxgroup.com/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "rapro", name: "Rapro", website: "https://rapro.com.tr/en", origin: "yerli", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "sachs", name: "Sachs", website: "https://sachsbrand.com/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "segautomotive", name: "SEG Automotive", website: "https://www.seg-automotive.com/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "silbak", name: "Silbak", website: "https://www.silbak.com/en", origin: "yerli", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "skf", name: "SKF", website: "https://vehicleaftermarket.skf.com/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "spart", name: "Spart", origin: "yerli", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "supsan", name: "Supsan", website: "https://supsan.com/tr/", origin: "yerli", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "swag", name: "SWAG", website: "https://www.swag.de/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "taifun", name: "Taifun", origin: "yerli", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "teknorot", name: "Teknorot", website: "https://www.teknorot.com/en/", origin: "yerli", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "trw", name: "TRW", website: "https://aftermarket.zf.com/en/aftermarket-portal/our-brands/trw/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "ucel", name: "Üçel", origin: "yerli", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "ufifilters", name: "UFI Filters", website: "https://www.ufi-aftermarket.com/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp", logoScale: 1.08 },
  { slug: "valeo", name: "Valeo", website: "https://www.valeoservice.com.tr/tr", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "vdo", name: "VDO", website: "https://www.vdo.com/en-en/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "vitesco", name: "Vitesco Technologies", website: "https://vehiclelifetimesolutions.schaeffler.com.tr/tr/catalog", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "wolflubricants", name: "Wolf Lubricants", website: "https://www.wolflubes.com/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "opar", name: "Opar", website: "https://www.opar.com/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp" },
  { slug: "marelli", name: "Magneti Marelli", website: "https://www.magnetimarelli-parts-and-services.com/", origin: "global", hasVerifiedLogo: true, logoFormat: "webp", logoScale: 1.3 },
];
