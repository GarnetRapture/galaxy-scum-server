import type { ReactNode } from "react"
import { MotionText } from "@/components/motion/MotionText"

export type PageHeaderProps = {
  eyebrow: string
  title: string
  description: string
  media?: ReactNode
  children?: ReactNode
}

export function PageHeader({ eyebrow, title, description, media, children }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div aria-hidden className="cy-nebula absolute inset-0" />
      <div aria-hidden className="cy-starfield absolute inset-0 opacity-80" />
      <div aria-hidden className="cy-grid-bg absolute inset-0 opacity-40" />
      <div className="relative mx-auto grid w-full max-w-shell gap-10 px-5 pt-36 pb-16 sm:px-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <div className="flex flex-col gap-6">
          <p className="flex items-center gap-3 font-mono text-eyebrow uppercase text-neon">
            <span aria-hidden className="cy-stripe h-3 w-10" />
            <MotionText text={eyebrow} mode="scramble" />
          </p>
          <MotionText as="h1" text={title} mode="split" glitch className="font-display text-hero font-black uppercase text-ink" />
          <MotionText as="p" text={description} mode="fade" delay={0.2} className="max-w-2xl text-lg leading-relaxed text-ink-dim" />
          {children}
        </div>
        {media}
      </div>
    </section>
  )
}
