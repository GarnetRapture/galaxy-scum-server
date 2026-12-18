import type { PointerEvent, ReactNode } from "react"
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react"
import { EASE_CYBER, REVEAL_DISTANCE, REVEAL_VIEWPORT, SPRING_TILT, TILT_DEGREES } from "@/shared/motion/tokens"
import { cn } from "@/shared/utils/cn"

export type MotionCardProps = {
  children: ReactNode
  delay?: number
  tilt?: boolean
  className?: string
}

export function MotionCard({ children, delay = 0, tilt = true, className }: MotionCardProps) {
  const reduceMotion = useReducedMotion()
  const pointerX = useMotionValue(0.5)
  const pointerY = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(pointerY, [0, 1], [TILT_DEGREES, -TILT_DEGREES]), SPRING_TILT)
  const rotateY = useSpring(useTransform(pointerX, [0, 1], [-TILT_DEGREES, TILT_DEGREES]), SPRING_TILT)
  const glareX = useTransform(pointerX, [0, 1], ["0%", "100%"])
  const glareY = useTransform(pointerY, [0, 1], ["0%", "100%"])
  const glare = useMotionTemplate`radial-gradient(420px circle at ${glareX} ${glareY}, color-mix(in oklab, var(--color-neon) 14%, transparent), transparent 60%)`
  const tiltEnabled = tilt && reduceMotion !== true

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    pointerX.set((event.clientX - bounds.left) / bounds.width)
    pointerY.set((event.clientY - bounds.top) / bounds.height)
  }

  const handlePointerLeave = () => {
    pointerX.set(0.5)
    pointerY.set(0.5)
  }

  return (
    <motion.div
      className={cn("group/motion-card relative h-full transform-3d", className)}
      initial={{ opacity: 0, y: REVEAL_DISTANCE }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={REVEAL_VIEWPORT}
      transition={{ duration: 0.8, delay, ease: EASE_CYBER }}
      style={tiltEnabled ? { rotateX, rotateY, transformPerspective: 1100 } : undefined}
      onPointerMove={tiltEnabled ? handlePointerMove : undefined}
      onPointerLeave={tiltEnabled ? handlePointerLeave : undefined}
    >
      {children}
      {tiltEnabled ? (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/motion-card:opacity-100"
          style={{ backgroundImage: glare }}
        />
      ) : null}
    </motion.div>
  )
}
