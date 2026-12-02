import { useRef, useState } from "react";
import { Play } from "lucide-react";
import type { AgendaMedia } from "@/lib/agenda";
import type { Lang } from "@/lib/i18n";

function ArticleVideo({ media, lang }: { media: AgendaMedia; lang: Lang }) {
  const video = useRef<HTMLVideoElement>(null);
  const playButton = useRef<HTMLButtonElement>(null);
  const [showPlay, setShowPlay] = useState(Boolean(media.poster));
  const label = media.alt[lang];
  return (
    <div className="relative overflow-hidden rounded-xl bg-slate-950">
      <video ref={video} className="block max-h-[70vh] w-full" controls={!showPlay} playsInline
        preload={media.poster ? "none" : "metadata"} poster={media.poster} src={media.src}
        aria-label={label} onEnded={() => setShowPlay(Boolean(media.poster))} />
      {showPlay && (
        <button type="button" ref={playButton}
          className="news-play absolute inset-0 m-auto grid h-14 w-14 place-items-center rounded-full border border-white/80 bg-[#102653]/90 text-white shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          aria-label={lang === "tr" ? `Videoyu oynat — ${label}` : `Play video — ${label}`}
          onClick={() => {
            const player = video.current;
            if (!player) return;
            const moveFocus = playButton.current === document.activeElement;
            setShowPlay(false);
            player.controls = true;
            if (moveFocus) player.focus();
            void player.play().catch(() => { /* Native controls allow another attempt. */ });
          }}>
          <Play className="ml-1 size-6" fill="currentColor" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export function NewsMedia({ media, lang }: { media?: AgendaMedia[]; lang: Lang }) {
  const [active, setActive] = useState(0);
  if (!media?.length) return null;
  const selected = media[active] ?? media[0];
  return (
    <div role="group" aria-label={lang === "tr" ? "Fotoğraf ve videolar" : "Photos and videos"} className="mt-8">
      {selected.kind === "video" ? (
        <ArticleVideo key={selected.src} media={selected} lang={lang} />
      ) : (
        <a href={selected.src} target="_blank" rel="noopener noreferrer"
          aria-label={lang === "tr" ? `Fotoğrafı tam boyutta aç — ${selected.alt.tr}` : `Open full-size image — ${selected.alt.en}`}
          className="block overflow-hidden rounded-xl bg-slate-50 focus-visible:outline-[#1B3A8F]">
          <img src={selected.src} alt={selected.alt[lang]} width={selected.width} height={selected.height}
            className="mx-auto block h-auto max-h-[min(78vh,46rem)] max-w-full object-contain" />
        </a>
      )}
      {media.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {media.map((asset, index) => (
            <button key={asset.src} type="button" aria-pressed={index === active}
              aria-label={`${index + 1} / ${media.length} — ${asset.alt[lang]}`}
              onClick={() => setActive(index)}
              className="grid h-12 w-16 place-items-center overflow-hidden rounded-md border-2 border-transparent bg-slate-100 text-[#1B3A8F] aria-pressed:border-[#1B3A8F] focus-visible:outline-offset-2">
              {asset.kind === "image" || asset.poster ? (
                <img src={asset.thumbnail ?? asset.poster ?? asset.src} alt="" loading="lazy" className="size-full object-cover" />
              ) : <Play aria-hidden="true" className="size-4" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function NewsCover({ media }: { media?: AgendaMedia[] }) {
  const cover = media?.find(asset => asset.kind === "image" || asset.poster);
  if (!cover) return null;
  return <img src={cover.thumbnail ?? cover.poster ?? cover.src} alt="" loading="lazy" width="144" height="100"
    className="h-16 w-16 shrink-0 rounded-md bg-slate-100 object-cover sm:h-24 sm:w-36" />;
}
