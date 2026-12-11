import { CompanyLogo } from "@/components/shared/CompanyLogo";
import { PortalLogo } from "@/components/shared/PortalLogo";
import { ContactMenuLink } from "@/components/shared/ContactMenuLink";
import React, { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { useEscapeKey, useScrolled } from "../../hooks/use-motion";
import { useLang, routeFor, type Lang } from "@/lib/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";

// Nav etiketleri: "Tedarikçiler" görünür kullanıcı terminolojisi olarak
// "İş Ortaklarımız" (nav'da kısaca "Partners"/"İş Ortaklarımız") oldu — route
// (/tedarikciler) bilinçli olarak DEĞİŞMEDİ, mevcut linkler kırılmasın diye
// (bkz. lib/i18n.ts routeFor). İç veri adı hâlâ "partners" (RouteKey).
const NAV: { key: "about" | "partners" | "operations" | "careers" | "news" | "contact"; label: Record<Lang, string> }[] = [
  { key: "about", label: { tr: "Hakkımızda", en: "About Us" } },
  { key: "partners", label: { tr: "İş Ortaklarımız", en: "Partners" } },
  { key: "operations", label: { tr: "Operasyon ve Lojistik", en: "Operations & Logistics" } },
  { key: "careers", label: { tr: "Kariyer", en: "Careers" } },
  { key: "news", label: { tr: "Haberler", en: "News" } },
  { key: "contact", label: { tr: "İletişim", en: "Contact" } },
];

const MENU_OPEN_LABEL: Record<Lang, string> = { tr: "Menüyü aç", en: "Open menu" };
const MENU_CLOSE_LABEL: Record<Lang, string> = { tr: "Menüyü kapat", en: "Close menu" };

export function SiteHeader() {
  // Çift eşik (90 gir / 20 çık): header'ın kendi yükseklik geçişi scroll
  // pozisyonunu hafifçe kaydırabildiği (scroll anchoring) için tek eşik,
  // sınırda ileri-geri salınıma (jitter) yol açıyordu — bkz. useScrolled.
  const scrolled = useScrolled(90, 20);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();
  const lang = useLang();

  useEffect(() => { setMobileOpen(false); }, [location]);
  useEscapeKey(() => setMobileOpen(false), mobileOpen);

  return (
    <>
      <header
        className="sticky top-0 z-50 transition-all duration-300 bg-white/90 backdrop-blur-md border-b border-slate-200"
        style={scrolled ? { background: "rgba(255,255,255,0.98)", borderColor: "rgba(15,23,42,0.1)", boxShadow: "0 4px 24px rgba(15,23,42,0.08)" } : {}}
      >
        <div className={`w-full px-6 lg:px-10 xl:px-16 flex items-center justify-between transition-[height] duration-300 ${scrolled ? "h-[59px] sm:h-[68px]" : "h-[88px] sm:h-28"}`}>

          <Link href={routeFor("home", lang)} className="flex shrink-0 items-center">
            <CompanyLogo className={`block h-auto transition-[width] duration-300 motion-reduce:transition-none ${scrolled ? "w-[148px] sm:w-[174px]" : "w-[196px] sm:w-[252px]"}`} />
          </Link>

          {/* Sağ grup: nav + dil + Parçabul butonu — Header Rebalance
              Round: eski gap-3/gap-4 sıkışık duruyordu (kullanıcı geri
              bildirimi), gap-4/gap-5'e çıkarıldı — daha kurumsal, daha az
              "yığılmış" bir sağ küme. */}
          <div className="flex items-center gap-4 xl:gap-6 shrink-0">
            <nav className="hidden xl:flex items-center gap-4 2xl:gap-6 text-[13.5px] font-medium tracking-tight text-slate-600">
              {NAV.map(({ key, label }) => {
                const href = routeFor(key, lang);
                const isActive = location === href || (key === "partners" && location.startsWith(href + "/"));
                return (
                  <div key={key} className="group/contact relative">
<Link

                    href={href}
                    className={`do-nav-link whitespace-nowrap transition-colors duration-200 ${
                      isActive ? "text-[#1B3A8F] font-semibold do-active" : "hover:text-[#1B3A8F]"
                    }`}
                  >
                    {label[lang]}
                  </Link>
{key === "contact" && <ContactMenuLink lang={lang} desktop />}
</div>
                );
              })}
            </nav>

            <span className="hidden xl:block w-px h-6 bg-slate-200 shrink-0" />

            <div className="hidden xl:block">
              <LanguageSwitcher />
            </div>

            {/* Parçabul — Header/Supplier Assets Round: SPART tamamen
                header'dan kaldırıldı (kullanıcı kararı; SPART footer'da
                kalmaya devam ediyor). B2B artık paylaşılan bir çerçeve/stack
                içinde değil, kendi başına duran kompakt bir buton — SPART
                gittiği için boşta kalan dikey stack alanı da kaldırıldı,
                buton nav satırıyla aynı hizada tek satır olarak duruyor.
                Biraz büyütüldü (px-4 h-9, text-[11px]) çünkü artık yalnız
                başına daha "kasıtlı" görünmesi gerekiyordu — SPART'ın
                küçük ikinci öğesi olmadan eski 26px yükseklik fazla
                mütevazı/kayıp kalıyordu. */}
            <a
              href="https://b2b.parcabul.com.tr/login.aspx"
              target="_blank"
              rel="noopener noreferrer"
              className="portal-hover hidden xl:flex h-9 shrink-0 items-center justify-center rounded-md border-2 border-[#1B3A8F] bg-white px-3 py-1.5 transition-colors hover:border-[#102763] hover:bg-[#F3F6FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3A8F]"
            >
              <PortalLogo />
            </a>

            <button
              type="button"
              aria-label={mobileOpen ? MENU_CLOSE_LABEL[lang] : MENU_OPEN_LABEL[lang]}
              aria-expanded={mobileOpen}
              aria-controls="do-site-mobile-nav"
              onClick={() => setMobileOpen(o => !o)}
              className="xl:hidden inline-flex items-center justify-center w-11 h-11 -mr-2.5 rounded-md text-slate-700 hover:bg-slate-100 transition-colors shrink-0"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile nav panel */}
        <div id="do-site-mobile-nav" className={`do-mobile-panel xl:hidden border-slate-200 ${mobileOpen ? "do-open border-t" : ""}`}>
          <div>
            <nav className="w-full px-6 py-3 flex flex-col">
              {NAV.map(({ key, label }) => {
                const href = routeFor(key, lang);
                const isActive = location === href || (key === "partners" && location.startsWith(href + "/"));
                return (
                  <div key={key} className="flex flex-col">
<Link

                    href={href}
                    className={`py-3 text-[15px] font-medium border-b border-slate-100 last:border-b-0 ${isActive ? "text-[#1B3A8F] font-semibold" : "text-slate-700 hover:text-[#1B3A8F]"}`}
                  >
                    {label[lang]}
                  </Link>
{key === "contact" && <ContactMenuLink lang={lang} />}
</div>
                );
              })}
              <div className="py-3 flex items-center justify-between border-t border-slate-100 mt-1 pt-4">
                <span className="text-[13px] font-medium text-slate-500">{lang === "tr" ? "Dil" : "Language"}</span>
                <LanguageSwitcher variant="mobile" />
              </div>
              <a
                href="https://b2b.parcabul.com.tr/login.aspx"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex min-h-11 shrink-0 items-center justify-center rounded-md border-2 border-[#1B3A8F] bg-white px-3 py-1.5 transition-colors hover:border-[#102763] hover:bg-[#F3F6FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3A8F]"
              >
                <PortalLogo />
              </a>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
