import { useRef, type ReactNode } from "react"
import { DESKTOP_MOTION_QUERY, gsap, useGSAP } from "@/shared/motion/gsap"
import { cn } from "@/shared/utils/cn"

export type HorizontalScrollerProps = {
  children: ReactNode
  label: string
  className?: string
}

export function HorizontalScroller({ children, label, className }: HorizontalScrollerProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const media = gsap.matchMedia()
      media.add(DESKTOP_MOTION_QUERY, () => {
        const section = sectionRef.current
        const track = trackRef.current
        if (section === null || track === null) {
          return
        }
        const distance = () => Math.max(0, track.scrollWidth - section.clientWidth)
        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: true,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })
      })
      return () => media.revert()
    },
    { scope: sectionRef },
  )

  return (
    <div
      ref={sectionRef}
      role="region"
      aria-label={label}
      className={cn("relative snap-x snap-mandatory overflow-x-auto motion-safe:lg:snap-none motion-safe:lg:overflow-hidden", className)}
    >
      <div ref={trackRef} className="flex w-max gap-6 px-5 py-6 sm:px-8 lg:items-center lg:py-0 motion-safe:lg:min-h-svh">
        {children}
      </div>
    </div>
  )
}
