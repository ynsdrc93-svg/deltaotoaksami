import { useEffect, useRef } from "react";
import type { Lang } from "@/lib/i18n";

type Announcement = {
  id: string;
  startsAt: string;
  endsAt: string;
  text: Record<Lang, { title: string; message: string }>;
};

// Add a dated, bilingual announcement here when there is approved content to publish.
const announcements: Announcement[] = [];

export function SiteAnnouncement({ lang }: { lang: Lang }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const now = Date.now();
  const active = announcements.find(({ startsAt, endsAt }) => Date.parse(startsAt) <= now && now < Date.parse(endsAt));

  useEffect(() => {
    const element = dialog.current;
    if (!active || !element) return;
    try {
      if (sessionStorage.getItem(`delta-announcement:${active.id}`)) return;
    } catch {
      // The dialog remains usable if the browser blocks storage.
    }
    if (!element.open) element.showModal();
  }, [active]);

  if (!active) return null;
  const { title, message } = active.text[lang];

  return (
    <dialog ref={dialog} aria-labelledby="site-announcement-title"
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-xl bg-white p-6 text-slate-900 shadow-2xl backdrop:bg-slate-950/60"
      onClose={() => {
        try { sessionStorage.setItem(`delta-announcement:${active.id}`, "dismissed"); }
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
