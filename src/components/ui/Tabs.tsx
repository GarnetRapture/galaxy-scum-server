import type { ComponentProps } from "react"
import { Tabs as TabsPrimitive } from "radix-ui"
import { cn } from "@/shared/utils/cn"

export function Tabs({ className, ...props }: ComponentProps<typeof TabsPrimitive.Root>) {
  return <TabsPrimitive.Root data-slot="tabs" className={cn("flex flex-col gap-6", className)} {...props} />
}

export function TabsList({ className, ...props }: ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn(
        "cy-chamfer cy-chamfer-sm inline-flex flex-wrap items-center gap-1 bg-panel p-1 ring-1 ring-inset ring-line backdrop-blur-md",
        className,
      )}
      {...props}
    />
  )
}

export function TabsTrigger({ className, ...props }: ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "cy-chamfer cy-chamfer-sm inline-flex h-11 cursor-pointer items-center justify-center gap-2 px-4 font-display text-xs font-semibold uppercase tracking-label text-ink-dim outline-none transition-colors duration-300 ease-cyber hover:text-neon focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-neon-yellow data-[state=active]:bg-neon data-[state=active]:text-void [&_svg]:size-4",
        className,
      )}
      {...props}
    />
  )
}

export function TabsContent({ className, ...props }: ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("outline-none data-[state=active]:animate-in data-[state=active]:fade-in-0", className)}
      {...props}
    />
  )
}
