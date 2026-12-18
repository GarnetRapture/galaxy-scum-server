import type { ReactNode } from "react"
import { ToggleGroup } from "radix-ui"
import { cn } from "@/shared/utils/cn"

export type SegmentedOption<Value extends string> = {
  value: Value
  label: ReactNode
}

export type SegmentedControlProps<Value extends string> = {
  value: Value
  options: readonly SegmentedOption<Value>[]
  onValueChange: (value: Value) => void
  label: string
  className?: string
}

export function SegmentedControl<Value extends string>({ value, options, onValueChange, label, className }: SegmentedControlProps<Value>) {
  const handleValueChange = (next: string) => {
    const option = options.find((candidate) => candidate.value === next)
    if (option !== undefined) {
      onValueChange(option.value)
    }
  }

  return (
    <ToggleGroup.Root
      type="single"
      value={value}
      onValueChange={handleValueChange}
      aria-label={label}
      className={cn("cy-chamfer cy-chamfer-sm inline-flex flex-wrap items-center gap-1 bg-panel p-1 ring-1 ring-inset ring-line backdrop-blur-md", className)}
    >
      {options.map((option) => (
        <ToggleGroup.Item
          key={option.value}
          value={option.value}
          className="cy-chamfer cy-chamfer-sm inline-flex h-9 cursor-pointer items-center gap-2 px-4 font-display text-xs font-semibold uppercase tracking-label text-ink-dim outline-none transition-colors duration-300 ease-cyber hover:text-neon focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-neon-yellow data-[state=on]:bg-neon data-[state=on]:text-void"
        >
          {option.label}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  )
}
