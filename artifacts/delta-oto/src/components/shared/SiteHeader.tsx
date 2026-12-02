import { useVisuals } from "@/lib/site-settings";
import { useSiteCopy } from "@/lib/site-content";
import { useCompany, navigationDefaults, } from "@/lib/site-settings";
import { ContactMenuLink } from "@/components/shared/ContactMenuLink";
import React, { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowRight, Menu, X } from "lucide-react";
import { useEscapeKey, useScrolled } from "../../hooks/use-motion";
import { useLang, routeFor, type Lang } from "@/lib/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";

const B2B_LABEL: Record<Lang, string> = { tr: "Parçabul", en: "Parçabul" };
const MENU_OPEN_LABEL: Record<Lang, string> = { tr: "Menüyü aç", en: "Open menu" };
const MENU_CLOSE_LABEL: Record<Lang, string> = { tr: "Menüyü kapat", en: "Close menu" };

export function SiteHeader() {

  const scrolled = useScrolled(90, 20);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();
  const lang = useLang();
  const visuals = useVisuals();
  const company = useCompany();
  const navigation = useSiteCopy("navigation", navigationDefaults);

  useEffect(() => { setMobileOpen(false); }, [location]);
  useEscapeKey(() => setMobileOpen(false), mobileOpen);

  return (
    <>
      <header
        className="sticky top-0 z-50 transition-all duration-300 bg-white/90 backdrop-blur-md border-b border-slate-200"
        style={scrolled ? { background: "rgba(255,255,255,0.98)", borderColor: "rgba(15,23,42,0.1)", boxShadow: "0 4px 24px rgba(15,23,42,0.08)" } : {}}
      >
        <div className={`w-full px-6 lg:px-10 xl:px-16 flex items-center justify-between transition-[height] duration-300 ${scrolled ? "h-[59px] sm:h-[68px]" : "h-[88px] sm:h-28"}`}>

          <Link href={routeFor("home", lang)} className="flex items-center shrink-0" aria-label={company.companyName}>
            <span
              className={`relative inline-block shrink-0 transition-[height,width] duration-300 -mt-0.5 sm:mt-0 ${
                scrolled ? "h-9 sm:h-12 w-[133px] sm:w-[177px]" : "h-[58px] sm:h-20 w-[213px] sm:w-[294px]"
              }`}
            >
              <img
                src={visuals.headerLogo}
                alt=""
                aria-hidden="true"
                width={883}
                height={240}
                className={`absolute inset-0 h-full w-full object-contain object-left transition-opacity duration-300 ${scrolled ? "opacity-0" : "opacity-100"}`}
              />
              <img
                src={company.logoUrl}
                alt=""
                aria-hidden="true"
                width={918}
                height={222}
                className={`absolute inset-0 h-full w-full object-contain object-left transition-opacity duration-300 ${scrolled ? "opacity-100" : "opacity-0"}`}
              />
            </span>
          </Link>

          <div className="flex items-center gap-4 xl:gap-6 shrink-0">
            <nav className="hidden xl:flex items-center gap-4 2xl:gap-6 text-[13.5px] font-medium tracking-tight text-slate-600">
              {navigation.map(({ key, label }) => {
                const href = routeFor(key, lang);
                const isActive = location === href;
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

            <a
              href={company.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden xl:flex items-center justify-center gap-1.5 px-5 h-9 rounded-[4px] bg-[#1B3A8F] hover:bg-[#2547B5] text-white text-[11px] font-bold tracking-[0.03em] transition-colors group whitespace-nowrap shrink-0"
            >
              {B2B_LABEL[lang].toUpperCase()}
              <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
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

        <div id="do-site-mobile-nav" className={`do-mobile-panel xl:hidden border-slate-200 ${mobileOpen ? "do-open border-t" : ""}`}>
          <div>
            <nav className="w-full px-6 py-3 flex flex-col">
              {navigation.map(({ key, label }) => {
                const href = routeFor(key, lang);
                const isActive = location === href;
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
                href={company.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="do-tap-target mt-3 bg-[#1B3A8F] hover:bg-[#2547B5] active:scale-[0.98] text-white text-[13.5px] font-semibold px-6 py-2.5 rounded-md transition-all duration-200 flex items-center justify-center gap-1.5"
              >
                {B2B_LABEL[lang]}
                <ArrowRight className="w-4 h-4" />
              </a>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
