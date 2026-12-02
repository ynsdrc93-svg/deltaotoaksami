import * as React from "react"

/** Adds `.do-in` to observed elements once they scroll into view, pairs with `.do-reveal*` CSS. */
export function useReveal() {
  const refs = React.useRef<(Element | null)[]>([])
  React.useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("do-in"); obs.unobserve(e.target) } }),
      { threshold: 0.12 }
    )
    refs.current.forEach(el => el && obs.observe(el))
    return () => obs.disconnect()
  }, [])
  return (el: Element | null) => { if (el && !refs.current.includes(el)) refs.current.push(el) }
}

export function useScrolled(enter = 40, exit = enter) {
  const [scrolled, setScrolled] = React.useState(false)
  React.useEffect(() => {
    const onScroll = () => {
      setScrolled((prev) => {
        const y = window.scrollY
        if (!prev && y > enter) return true
        if (prev && y <= exit) return false
        return prev
      })
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [enter, exit])
  return scrolled
}

/** Counts up to `target` once `start` flips true; snaps straight to `target` under prefers-reduced-motion. */
export function useCounter(target: number, duration = 1600, start = false) {
  const [val, setVal] = React.useState(0)
  React.useEffect(() => {
    if (!start) return
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVal(target)
      return
    }
    let raf: number
    const startTime = performance.now()
    const step = (now: number) => {
      const p = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setVal(Math.round(eased * target))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [start, target, duration])
  return val
}

export function useScrollProgress() {
  const [p, setP] = React.useState(0)
  React.useEffect(() => {
    let raf = 0
    const update = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight
      setP(h > 0 ? Math.min(window.scrollY / h, 1) : 0)
      raf = 0
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf) }
  }, [])
  return p
}

/** No-ops under prefers-reduced-motion. */
export function useParallax<T extends HTMLElement>(speed = 0.12) {
  const ref = React.useRef<T | null>(null)
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let raf = 0
    const update = () => {
      const el = ref.current
      if (el) {
        const rect = el.getBoundingClientRect()
        const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * speed
        el.style.transform = `translate3d(0, ${(-offset).toFixed(1)}px, 0) scale(1.16)`
      }
      raf = 0
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf) }
  }, [speed])
  return ref
}

export function useSectionProgress<T extends HTMLElement>(
  mode: "settle" | "transit" | "reveal" | "focus" = "settle",

  focusRange: readonly [number, number] = [0.88, 0.16]
) {
  const ref = React.useRef<T | null>(null)
  const [progress, setProgress] = React.useState(0)

  const [focusEnterFraction, focusExitFraction] = focusRange
  React.useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1)
      return
    }
    let raf = 0
    const update = () => {
      const el = ref.current
      if (el) {
        const rect = el.getBoundingClientRect()
        const vh = window.innerHeight
        // Tuned via live QA at 1440x810 / 1920x1080 / 390x844 (see task
        // report) — the module's top must reach roughly the lower quarter
        // of the viewport before progress starts moving at all.
        const entryFraction = 0.75

        const start =
          mode === "focus" ? vh * focusEnterFraction - rect.height / 2 :
          mode === "reveal" ? vh * entryFraction :
          vh
        let end: number
        if (mode === "transit") {
          end = -rect.height
        } else if (mode === "focus") {
          end = vh * focusExitFraction - rect.height / 2
        } else if (mode === "reveal") {
          const revealTravelFraction = 1.1        // raw travel budget requested — the height-based floor below decides how much of it is actually usable

          const minVisibleAtEnd = 0.6
          const minEnd = -(rect.height * (1 - minVisibleAtEnd))
          end = Math.max(minEnd, start - vh * revealTravelFraction)
        } else {
          const topSafeMargin = 0.12 * vh   // stay clear of a sticky header near the top of the viewport
          const bottomSafeMargin = 24        // small breathing room above the viewport's bottom edge
          const minTravel = 80               // guarantee some real scroll distance maps to 0→1, never an instant jump
          const rawEnd = Math.max(topSafeMargin, vh - bottomSafeMargin - rect.height)
          end = Math.min(rawEnd, start - minTravel)
        }
        setProgress(Math.min(Math.max((start - rect.top) / (start - end), 0), 1))
      }
      raf = 0
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf) }
  }, [mode, focusEnterFraction, focusExitFraction])
  return [ref, progress] as const
}

export function useViewportFocusIndex(count: number, focusFraction = 0.5, maxDistanceFraction = 0.4) {
  const refs = React.useRef<(HTMLElement | null)[]>([])
  const [activeIndex, setActiveIndex] = React.useState(-1)
  const setRefs = React.useMemo(
    () => Array.from({ length: count }, (_, i) => (el: HTMLElement | null) => { refs.current[i] = el }),
    [count]
  )

  React.useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return
    }
    let raf = 0
    const update = () => {
      const vh = window.innerHeight
      const focusY = vh * focusFraction
      const maxDist = vh * maxDistanceFraction
      let bestIdx = -1
      let bestDist = Infinity
      refs.current.forEach((el, i) => {
        if (!el) return
        const rect = el.getBoundingClientRect()
        const onScreen = rect.top < vh && rect.bottom > 0
        if (!onScreen) return
        const centerY = rect.top + rect.height / 2
        const dist = Math.abs(centerY - focusY)
        if (dist < maxDist && dist < bestDist) { bestDist = dist; bestIdx = i }
      })
      if (bestIdx >= 0) setActiveIndex(bestIdx)
      raf = 0
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf) }
  }, [count, focusFraction, maxDistanceFraction])

  return [setRefs, activeIndex] as const
}

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = React.useState(false)
  React.useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  }, [])
  return reduced
}

/** Escape-to-close for dismissible panels (mobile nav, etc). */
export function useEscapeKey(onEscape: () => void, active: boolean) {
  React.useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onEscape() }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [active, onEscape])
}
