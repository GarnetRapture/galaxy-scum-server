import { motion, useScroll, useSpring } from "motion/react"
import { SPRING_PROGRESS } from "@/shared/motion/tokens"

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, SPRING_PROGRESS)

  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-60 h-0.5 origin-left bg-linear-to-r from-neon via-neon-violet to-nebula-blue"
      style={{ scaleX }}
    />
  )
}
