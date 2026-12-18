import type { PointerEvent, ReactNode } from "react"
import { motion, useReducedMotion, useSpring } from "motion/react"
import { MAGNET_STRENGTH, SPRING_MAGNET } from "@/shared/motion/tokens"
import { cn } from "@/shared/utils/cn"

export type MotionButtonProps = {
  children: ReactNode
  strength?: number
  className?: string
}

export function MotionButton({ children, strength = MAGNET_STRENGTH, className }: MotionButtonProps) {
  const reduceMotion = useReducedMotion()
  const offsetX = useSpring(0, SPRING_MAGNET)
  const offsetY = useSpring(0, SPRING_MAGNET)
  const magnetEnabled = reduceMotion !== true

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    offsetX.set((event.clientX - (bounds.left + bounds.width / 2)) * strength)
    offsetY.set((event.clientY - (bounds.top + bounds.height / 2)) * strength)
  }

  const handlePointerLeave = () => {
    offsetX.set(0)
    offsetY.set(0)
  }

  return (
    <motion.div
      className={cn("inline-flex", className)}
      style={magnetEnabled ? { x: offsetX, y: offsetY } : undefined}
      onPointerMove={magnetEnabled ? handlePointerMove : undefined}
      onPointerLeave={magnetEnabled ? handlePointerLeave : undefined}
    >
      {children}
    </motion.div>
  )
}
