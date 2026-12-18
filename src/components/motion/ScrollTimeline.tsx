import { useRef } from "react"
import { gsap, MOTION_ALLOWED_QUERY, useGSAP } from "@/shared/motion/gsap"

export type TimelineStep = {
  id: string
  title: string
  description: string
  eyebrow?: string
}

export function ScrollTimeline({ steps }: { steps: readonly TimelineStep[] }) {
  const timelineRef = useRef<HTMLOListElement>(null)

  useGSAP(
    () => {
      const media = gsap.matchMedia()
      media.add(MOTION_ALLOWED_QUERY, () => {
        gsap.fromTo(
          "[data-timeline-beam]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: timelineRef.current, start: "top 75%", end: "bottom 60%", scrub: true },
          },
        )
        gsap.from("[data-timeline-node]", {
          scale: 0,
          stagger: 0.12,
          duration: 0.5,
          ease: "back.out(2)",
          scrollTrigger: { trigger: timelineRef.current, start: "top 80%", once: true },
        })
      })
      return () => media.revert()
    },
    { scope: timelineRef },
  )

  return (
    <ol ref={timelineRef} className="relative grid gap-8 pl-12">
      <span aria-hidden className="absolute top-2 bottom-2 left-[1.05rem] w-px bg-line" />
      <span
        aria-hidden
        data-timeline-beam
        className="absolute top-2 bottom-2 left-[1.05rem] w-px origin-top bg-linear-to-b from-neon via-neon-violet to-nebula-blue shadow-neon"
      />
      {steps.map((step, index) => (
        <li key={step.id} className="relative flex flex-col gap-1.5">
          <span
            data-timeline-node
            className="cy-chamfer cy-chamfer-sm absolute top-0 -left-12 grid size-9 place-items-center bg-void font-mono text-xs font-bold text-neon ring-1 ring-inset ring-neon"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          {step.eyebrow === undefined ? null : (
            <p className="font-mono text-xs uppercase tracking-label text-neon-violet">{step.eyebrow}</p>
          )}
          <h3 className="font-display text-base font-semibold uppercase tracking-heading text-ink">{step.title}</h3>
          <p className="text-sm leading-relaxed text-ink-dim">{step.description}</p>
        </li>
      ))}
    </ol>
  )
}
