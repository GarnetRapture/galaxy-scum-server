import { useEffect, useState } from "react"
import { motion, useReducedMotion, useSpring } from "motion/react"
import { FINE_POINTER_QUERY, useMediaQuery } from "@/shared/hooks/use-media-query"
import { SPRING_CURSOR } from "@/shared/motion/tokens"
import { cn } from "@/shared/utils/cn"

const INTERACTIVE_SELECTOR = "a, button, [role='button'], [role='tab'], input, select, textarea, label"

export function CursorReticle() {
  const finePointer = useMediaQuery(FINE_POINTER_QUERY)
  const reduceMotion = useReducedMotion()
  const enabled = finePointer && reduceMotion !== true
  const pointerX = useSpring(-200, SPRING_CURSOR)
  const pointerY = useSpring(-200, SPRING_CURSOR)
  const [overInteractive, setOverInteractive] = useState(false)

  useEffect(() => {
    if (!enabled) {
      return
    }
    const handlePointerMove = (event: PointerEvent) => {
      pointerX.set(event.clientX)
      pointerY.set(event.clientY)
      setOverInteractive(event.target instanceof Element && event.target.closest(INTERACTIVE_SELECTOR) !== null)
    }
    window.addEventListener("pointermove", handlePointerMove, { passive: true })
    return () => window.removeEventListener("pointermove", handlePointerMove)
  }, [enabled, pointerX, pointerY])

  if (!enabled) {
    return null
  }

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-90 -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
      style={{ x: pointerX, y: pointerY }}
    >
      <div
        className={cn(
          "relative size-7 transition-[width,height,transform] duration-300 ease-cyber",
          overInteractive && "size-12 rotate-45",
        )}
      >
        <span className="absolute top-0 left-0 size-2 border-t border-l border-neon" />
        <span className="absolute top-0 right-0 size-2 border-t border-r border-neon" />
        <span className="absolute bottom-0 left-0 size-2 border-b border-l border-neon" />
        <span className="absolute right-0 bottom-0 size-2 border-r border-b border-neon" />
        <span className="absolute top-1/2 left-1/2 size-1 -translate-x-1/2 -translate-y-1/2 bg-neon-violet" />
      </div>
    </motion.div>
  )
}
