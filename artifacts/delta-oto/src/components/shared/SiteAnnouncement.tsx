import { useSiteCopy } from "@/lib/site-content";
import { useLocation } from "wouter";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";

export const announcementDefaults = {
  enabled: false,
  startsAt: "",
  endsAt: "",
  text: { tr: { title: "", message: "" }, en: { title: "", message: "" } },
};

export function SiteAnnouncement({ lang }: { lang: Lang }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const announcement = useSiteCopy("announcement", announcementDefaults);
  const [path] = useLocation();
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    if (!announcement.enabled) return;
    const interval = window.setInterval(() => setNow(Date.now()), 15000);
    return () => window.clearInterval(interval);
  }, [announcement.enabled]);
  const active = !path.startsWith("/yonetim") && announcement.enabled
    && Date.parse(announcement.startsAt) <= now && now < Date.parse(announcement.endsAt)
    ? announcement : undefined;
  const storageKey = `delta-announcement:${announcement.startsAt}:${announcement.text.tr.title}`;

  useEffect(() => {
    const element = dialog.current;
    if (!active || !element) return;
    try {
      if (sessionStorage.getItem(storageKey)) return;
    } catch {
      // The dialog remains usable if the browser blocks storage.
    }
    if (!element.open) element.showModal();
  }, [active, storageKey]);

  if (!active) return null;
  const { title, message } = active.text[lang];

  return (
    <dialog ref={dialog} aria-labelledby="site-announcement-title"
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-xl bg-white p-6 text-slate-900 shadow-2xl backdrop:bg-slate-950/60"
      onClose={() => {
        try { sessionStorage.setItem(storageKey, "dismissed"); }
        catch { /* Keep dismissal available without storage. */ }
      }}>
      <h2 id="site-announcement-title" className="text-xl font-bold">{title}</h2>
      <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-600">{message}</p>
      <form method="dialog" className="mt-5">
        <button className="rounded-md bg-[#1B3A8F] px-4 py-2 text-sm font-semibold text-white">
          {lang === "tr" ? "Kapat" : "Close"}
        </button>
      </form>
    </dialog>
  );
}
