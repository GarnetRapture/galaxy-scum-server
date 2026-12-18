import { useRef, type ReactNode } from "react"
import { gsap, MOTION_ALLOWED_QUERY, useGSAP } from "@/shared/motion/gsap"

export type ParallaxProps = {
  children: ReactNode
  speed?: number
  className?: string
}

export function Parallax({ children, speed = 0.18, className }: ParallaxProps) {
  const layerRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const layer = layerRef.current
      if (layer === null) {
        return
      }
      const media = gsap.matchMedia()
      media.add(MOTION_ALLOWED_QUERY, () => {
        gsap.fromTo(
          layer,
          { yPercent: -speed * 50 },
          {
            yPercent: speed * 50,
            ease: "none",
            scrollTrigger: { trigger: layer, start: "top bottom", end: "bottom top", scrub: true },
          },
        )
      })
      return () => media.revert()
    },
    { scope: layerRef, dependencies: [speed] },
  )

  return (
    <div ref={layerRef} className={className}>
      {children}
    </div>
  )
}
