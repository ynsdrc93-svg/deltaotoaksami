import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import type { Lang } from "../lib/i18n";
import "./hero-carousel.css";

const interval = 5000;
const slideSources = [
  "/images/delta-oto-hero-facility.webp",
  "/images/hero-aftermarket-parts.webp",
  "/images/hero-aftermarket-selection.webp",
  "/images/hero-aftermarket-application.webp",
];
const positions = ["object-[88%_50%] lg:object-[50%_38%]", "object-[82%_50%] lg:object-center", "object-[73%_50%] lg:object-center", "object-[70%_50%] lg:object-center"];

export function HeroCarousel({ lang, sources = slideSources, children }: {
  lang: Lang; sources?: string[]; children: (controls: ReactNode) => ReactNode;
}) {
  const root = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [inView, setInView] = useState(false);
  const [visible, setVisible] = useState(!document.hidden);
  const [loadRest, setLoadRest] = useState(false);
  const [loaded, setLoaded] = useState<string[]>([]);
  const next = (index + 1) % sources.length;
  const running = !paused && inView && visible && loaded.includes(sources[next]);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    if (root.current) observer.observe(root.current);
    const onVisibility = () => setVisible(!document.hidden);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => setPaused(motion.matches);
    document.addEventListener("visibilitychange", onVisibility);
    motion.addEventListener("change", onMotion);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      motion.removeEventListener("change", onMotion);
    };
  }, []);
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setIndex(next), interval);
    return () => window.clearTimeout(timer);
  }, [next, running]);
  const tr = lang === "tr";
  const controls = (
    <div className="inline-flex shrink-0 items-center sm:ml-2">
      {sources.map((_, i) => (
        <button key={i} type="button" aria-label={tr ? `${i + 1}. görseli göster` : `Show image ${i + 1}`}
          aria-current={index === i ? "true" : undefined}
          onClick={() => { setIndex(i); setPaused(true); }}
          className="h-11 w-6 sm:w-9 px-0.5 sm:px-1 flex items-center focus-visible:outline-white">
          <span className={`block relative overflow-hidden h-[3px] rounded-full w-full ${index === i ? "bg-white/50" : "bg-white/30"}`}>
            {index === i && <span style={{ animationDuration: interval + "ms" }} className={`block h-full bg-white ${running ? "delta-slide-progress" : ""}`} />}
          </span>
        </button>
      ))}
      <button type="button" aria-label={paused ? (tr ? "Slaytları oynat" : "Play slideshow") : (tr ? "Slaytları duraklat" : "Pause slideshow")}
        onClick={() => setPaused(!paused)} className="news-play h-11 w-7 sm:w-11 inline-grid place-items-center text-white rounded-full hover:bg-white/15">
        {paused ? <Play size={15} /> : <Pause size={15} />}
      </button>
    </div>
  );
  return (
    <section ref={root} aria-label="Delta Oto" className="relative min-h-[min(560px,calc(100svh-112px))] lg:min-h-[calc(100svh-136px)] flex items-center overflow-hidden bg-[#0e1016] text-white">
      <div className="absolute inset-0" aria-hidden="true">
        {sources.map((src, i) => (i === 0 || loadRest || index === i) && (
          <img key={src + i} src={src} alt="" fetchPriority={i === 0 ? "high" : "low"}
            onLoad={() => { setLoadRest(true); setLoaded(current => current.includes(src) ? current : [...current, src]); }}
            onError={() => setLoadRest(true)}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 motion-reduce:transition-none ${positions[i]} ${index === i ? "opacity-100" : "opacity-0"}`} />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-[#090e19]/95 via-[#090e19]/65 to-[#090e19]/20 lg:via-[#090e19]/35 lg:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090e19]/80 via-transparent to-transparent" />
      </div>
      {children(controls)}
    </section>
  );
}
