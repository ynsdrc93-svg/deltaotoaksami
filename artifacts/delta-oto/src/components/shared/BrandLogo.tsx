import { routeFor, useLang } from "@/lib/i18n";
import type { Brand } from "@/lib/brands";

type BrandLogoSize = "wall" | "strip" | "gallery";

interface SizeStyle {
  light: string;
  dark: string;
  img: string;
  textSize: string;
  textHover: string;
}

const SIZES: Record<BrandLogoSize, SizeStyle> = {
  wall: {

    light: "do-card bg-white rounded-2xl flex items-center justify-center h-16 px-2 py-2 sm:h-32 sm:px-4 sm:py-6 lg:h-36 shadow-sm",
    dark: "do-card bg-[#0e1016] border border-white/10 rounded-2xl flex items-center justify-center h-16 px-2 py-2 sm:h-32 sm:px-4 sm:py-6 lg:h-36 shadow-sm",
    img: "max-h-8 sm:max-h-12 lg:max-h-16 w-auto h-auto max-w-full object-contain",

    textSize: "text-[17px] tracking-normal",
    textHover: "",
  },

  gallery: {
    light: "border border-slate-200 rounded-lg bg-white flex items-center justify-center h-16 px-3 hover:border-[#1B3A8F]/30 transition-colors",
    dark: "border border-white/10 rounded-lg bg-[#0e1016] flex items-center justify-center h-16 px-3 hover:border-white/25 transition-colors",
    img: "max-h-8 max-w-full w-auto h-auto object-contain",
    textSize: "text-[11px] tracking-tight",
    textHover: "",
  },

  strip: {
    light: "group relative shrink-0 mx-1.5 sm:mx-2.5 w-[90px] sm:w-[170px] bg-white rounded-lg h-16 px-2 sm:px-4 flex items-center justify-center shadow-sm hover:shadow-lg hover:z-10 transition-shadow duration-300",
    dark: "group relative shrink-0 mx-1.5 sm:mx-2.5 w-[90px] sm:w-[170px] bg-[#0e1016] border border-white/10 rounded-lg h-16 px-2 sm:px-4 flex items-center justify-center shadow-sm hover:shadow-lg hover:z-10 transition-shadow duration-300",
    img: "max-h-6 sm:max-h-7 max-w-[70px] sm:max-w-[110px] w-auto h-auto object-contain group-hover:scale-125 transition-transform duration-300",
    textSize: "text-[10px] sm:text-[11px] tracking-tight",
    textHover: "group-hover:scale-110 transition-transform duration-300",
  },
};

export function BrandLogo({
  brand,
  size = "wall",
  hidden,
  onNavigateAttempt,
}: {
  brand: Brand;
  size?: BrandLogoSize;
  /** Şerit gibi kopyalanan/gizli duplikasyonlar için — aria-hidden + tabIndex=-1 uygular. */
  hidden?: boolean;

  onNavigateAttempt?: (brand: Brand, url: string) => void;
}) {
  const lang = useLang();
  const style = SIZES[size];
  const isDark = brand.logoBackground === "dark";
  const textColor = isDark ? "text-white" : "text-[#1B3A8F]";

  const scaleStyle = brand.logoScale && brand.logoScale !== 1 ? { transform: `scale(${brand.logoScale})` } : undefined;

  const content = (brand.logoUrl || brand.hasVerifiedLogo) ? (
    <img
      src={brand.logoUrl || `/images/brands/${brand.slug}.${brand.logoFormat ?? "png"}`}
      alt={brand.name}
      className={style.img}
      style={scaleStyle}
    />
  ) : (
    <span className={`${textColor} font-black text-center leading-tight px-2 ${style.textSize} ${style.textHover}`}>
      {brand.name}
    </span>
  );

  const cardClass = isDark ? style.dark : style.light;
  const a11yProps = hidden ? { "aria-hidden": true, tabIndex: -1 } : {};

  if (brand.slug === "spart") {
    return (
      <a href={routeFor("spart", lang)} target="_blank" rel="noopener noreferrer" title={brand.name} className={cardClass} {...a11yProps}>
        {content}
      </a>
    );
  }
  if (brand.website) {
    const websiteUrl = brand.website;
    return (
      <a
        href={websiteUrl}
        target="_blank"
        rel="noopener noreferrer"
        title={brand.name}
        className={cardClass}
        onClick={(e) => {
          // "(hover: hover)" = gerçek fare/trackpad. Dokunmatikte bunu
          // devre dışı bırakıp callback'e devrederiz; masaüstü tıklaması
          // hiçbir zaman kesilmez, her zaman doğrudan yeni sekmede açılır.
          if (onNavigateAttempt && !window.matchMedia("(hover: hover)").matches) {
            e.preventDefault();
            onNavigateAttempt(brand, websiteUrl);
          }
        }}
        {...a11yProps}
      >
        {content}
      </a>
    );
  }
  return (
    <div title={brand.name} className={cardClass}>
      {content}
    </div>
  );
}
