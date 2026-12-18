import { useEffect, useRef, useState } from "react"
import { animate, useInView, useMotionValue, useMotionValueEvent, useReducedMotion } from "motion/react"
import { EASE_CYBER } from "@/shared/motion/tokens"

export type CountUpProps = {
  value: number
  format: (value: number) => string
  className?: string
}

export function CountUp({ value, format, className }: CountUpProps) {
  const elementRef = useRef<HTMLSpanElement>(null)
  const inView = useInView(elementRef, { once: true })
  const reduceMotion = useReducedMotion()
  const count = useMotionValue(0)
  const [current, setCurrent] = useState(0)

  useMotionValueEvent(count, "change", (latest) => {
    setCurrent(Math.round(latest))
  })

  useEffect(() => {
    if (!inView) {
      return
    }
    const controls = animate(count, value, { duration: reduceMotion === true ? 0 : 1.6, ease: EASE_CYBER })
    return () => controls.stop()
  }, [count, inView, reduceMotion, value])

  return (
    <span ref={elementRef} className={className}>
      {format(current)}
    </span>
  )
}
