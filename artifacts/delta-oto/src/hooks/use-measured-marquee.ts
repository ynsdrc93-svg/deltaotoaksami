import React from "react"

export function useMeasuredMarquee(count: number, speed = 42) {
  const cropRef = React.useRef<HTMLDivElement | null>(null)
  const trackRef = React.useRef<HTMLDivElement | null>(null)
  const itemRefs = React.useRef<(HTMLElement | null)[]>([])
  const seqBStartRef = React.useRef<HTMLElement | null>(null)

  const setItemRef = React.useMemo(
    () => Array.from({ length: count }, (_, i) => (el: HTMLElement | null) => { itemRefs.current[i] = el }),
    [count]
  )
  const setSeqBStart = React.useCallback((el: HTMLElement | null) => { seqBStartRef.current = el }, [])

  const loopDistance = React.useRef(0)
  const x = React.useRef(0)
  const pausedRef = React.useRef(false)

  const applyTransform = React.useCallback(() => {
    if (trackRef.current) trackRef.current.style.transform = `translate3d(${x.current}px,0,0)`
  }, [])

  const measure = React.useCallback(() => {
    const a = itemRefs.current[0]
    const b = seqBStartRef.current
    if (a && b) {
      const d = b.getBoundingClientRect().left - a.getBoundingClientRect().left
      if (d > 0) loopDistance.current = d
    }
  }, [])

  React.useEffect(() => {
    measure()
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => measure()) : null
    if (ro && trackRef.current) ro.observe(trackRef.current)
    window.addEventListener("resize", measure)
    return () => { ro?.disconnect(); window.removeEventListener("resize", measure) }
  }, [measure, count])

  React.useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return
    }
    let raf = 0
    let last = 0
    const tick = (now: number) => {
      if (!last) last = now
      const dt = Math.min(now - last, 50) / 1000
      last = now
      if (!pausedRef.current && loopDistance.current > 0) {
        x.current -= speed * dt
        if (x.current <= -loopDistance.current) x.current += loopDistance.current
        applyTransform()
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [speed, applyTransform])

  const setPaused = React.useCallback((p: boolean) => { pausedRef.current = p }, [])

  const focusItemIntoView = React.useCallback((i: number) => {
    const el = itemRefs.current[i]
    const container = cropRef.current
    if (!el || !container) return
    const elRect = el.getBoundingClientRect()
    const contRect = container.getBoundingClientRect()
    const pad = 24
    let delta = 0
    if (elRect.left < contRect.left + pad) delta = (contRect.left + pad) - elRect.left
    else if (elRect.right > contRect.right - pad) delta = (contRect.right - pad) - elRect.right
    if (delta !== 0) {
      x.current += delta
      applyTransform()
    }
  }, [applyTransform])

  return { cropRef, trackRef, setItemRef, setSeqBStart, setPaused, focusItemIntoView }
}
