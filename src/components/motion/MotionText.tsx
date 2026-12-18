import { useRef } from "react"
import { gsap, MOTION_ALLOWED_QUERY, SCRAMBLE_CHARSET, SplitText, useGSAP } from "@/shared/motion/gsap"
import { cn } from "@/shared/utils/cn"

export type MotionTextMode = "split" | "scramble" | "fade"

export type MotionTextTag = "h1" | "h2" | "h3" | "p" | "span"

export type MotionTextProps = {
  text: string
  as?: MotionTextTag
  mode?: MotionTextMode
  delay?: number
  glitch?: boolean
  className?: string
}

const REVEAL_START = "top 90%"

export function MotionText({ text, as: Tag = "span", mode = "split", delay = 0, glitch = false, className }: MotionTextProps) {
  const textRef = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      const element = textRef.current
      if (element === null) {
        return
      }
      const media = gsap.matchMedia()
      media.add(MOTION_ALLOWED_QUERY, () => {
        const scrollTrigger = { trigger: element, start: REVEAL_START, once: true }
        if (mode === "scramble") {
          gsap.to(element, {
            duration: 1.4,
            delay,
            ease: "none",
            scrambleText: { text, chars: SCRAMBLE_CHARSET, revealDelay: 0.35, speed: 0.45 },
            scrollTrigger,
          })
          return
        }
        if (mode === "split") {
          SplitText.create(element, {
            type: "words,chars",
            mask: "words",
            autoSplit: true,
            onSplit: (split) =>
              gsap.from(split.chars, {
                yPercent: 115,
                opacity: 0,
                duration: 0.9,
                ease: "expo.out",
                stagger: 0.016,
                delay,
                scrollTrigger,
              }),
          })
          return
        }
        gsap.from(element, { autoAlpha: 0, y: 24, filter: "blur(10px)", duration: 1, ease: "expo.out", delay, scrollTrigger })
      })
      return () => media.revert()
    },
    { scope: textRef, dependencies: [text, mode, delay] },
  )

  return (
    <Tag className={cn(glitch && "cy-glitch", className)} data-text={glitch ? text : undefined}>
      <span ref={textRef}>{text}</span>
    </Tag>
  )
}
