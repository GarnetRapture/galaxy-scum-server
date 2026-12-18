import type { ReactNode } from "react"
import { motion } from "motion/react"
import { EASE_CYBER } from "@/shared/motion/tokens"

export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-75 bg-void"
        initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
        animate={{ clipPath: "inset(0% 0% 100% 0%)" }}
        exit={{ clipPath: "inset(100% 0% 0% 0%)" }}
        transition={{ duration: 0.65, ease: EASE_CYBER }}
      >
        <div className="absolute inset-x-0 bottom-0 h-px bg-neon shadow-neon" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
        exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
        transition={{ duration: 0.55, ease: EASE_CYBER }}
      >
        {children}
      </motion.div>
    </>
  )
}
