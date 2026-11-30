import { routeFor, type Lang } from "@/lib/i18n";

export function ContactMenuLink({ lang, desktop = false }: { lang: Lang; desktop?: boolean }) {
  return (
    <a href={routeFor("contact", lang) + "#temsilci"}
      className={desktop
        ? "absolute right-0 top-full z-10 hidden w-max rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 shadow-lg hover:text-[#1B3A8F] focus-visible:outline-[#1B3A8F] group-hover/contact:block group-focus-within/contact:block"
        : "border-b border-slate-100 py-2.5 pl-4 text-sm font-medium text-[#1B3A8F]"}>
      {lang === "tr" ? "Bölge Temsilcinizi Bulun" : "Find Your Regional Representative"}
    </a>
  );
}
