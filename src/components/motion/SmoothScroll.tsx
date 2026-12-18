import { useEffect, useRef, type ReactNode } from "react"
import { useLocation } from "react-router-dom"
import { ReactLenis, useLenis, type LenisRef } from "lenis/react"
import { useReducedMotion } from "motion/react"
import { gsap, ScrollTrigger } from "@/shared/motion/gsap"

const LENIS_OPTIONS = { autoRaf: false, lerp: 0.09, smoothWheel: true, anchors: true } as const

function ScrollTriggerBridge() {
  useLenis(() => {
    ScrollTrigger.update()
  })
  return null
}

function RouteScrollReset() {
  const { pathname } = useLocation()
  const lenis = useLenis()

  useEffect(() => {
    if (lenis === undefined) {
      window.scrollTo({ top: 0 })
    } else {
      lenis.scrollTo(0, { immediate: true })
    }
    ScrollTrigger.refresh()
  }, [pathname, lenis])

  return null
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion()
  const lenisRef = useRef<LenisRef>(null)

  useEffect(() => {
    if (reduceMotion === true) {
      return
    }
    const tick = (seconds: number) => {
      lenisRef.current?.lenis?.raf(seconds * 1000)
    }
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
    }
  }, [reduceMotion])

  if (reduceMotion === true) {
    return (
      <>
        <RouteScrollReset />
        {children}
      </>
    )
  }

  return (
    <ReactLenis root options={LENIS_OPTIONS} ref={lenisRef}>
      <ScrollTriggerBridge />
      <RouteScrollReset />
      {children}
    </ReactLenis>
  )
}
