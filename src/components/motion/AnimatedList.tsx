import type { ReactNode } from "react"
import { motion, type Variants } from "motion/react"
import { EASE_CYBER, REVEAL_DISTANCE, REVEAL_VIEWPORT } from "@/shared/motion/tokens"

export type AnimatedListItem = {
  id: string
  content: ReactNode
}

export type AnimatedListProps = {
  items: AnimatedListItem[]
  className?: string
  itemClassName?: string
  stagger?: number
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: REVEAL_DISTANCE, filter: "blur(6px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: EASE_CYBER }, transitionEnd: { filter: "none" } },
}

export function AnimatedList({ items, className, itemClassName, stagger = 0.06 }: AnimatedListProps) {
  const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: stagger } },
  }

  return (
    <motion.div role="list" className={className} variants={containerVariants} initial="hidden" whileInView="visible" viewport={REVEAL_VIEWPORT}>
      {items.map((item) => (
        <motion.div key={item.id} role="listitem" className={itemClassName} variants={itemVariants}>
          {item.content}
        </motion.div>
      ))}
    </motion.div>
  )
}
