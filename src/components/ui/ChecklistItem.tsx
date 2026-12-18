import { useId } from "react"
import { Check } from "lucide-react"
import { Checkbox as CheckboxPrimitive } from "radix-ui"
import { cn } from "@/shared/utils/cn"

export type ChecklistItemProps = {
  label: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  className?: string
}

export function ChecklistItem({ label, checked, onCheckedChange, className }: ChecklistItemProps) {
  const id = useId()

  return (
    <div
      className={cn(
        "cy-chamfer cy-chamfer-sm flex items-start gap-3 bg-deep/60 px-4 py-3 ring-1 ring-inset transition-colors duration-300 ease-cyber",
        checked ? "ring-neon-green/50" : "ring-line",
        className,
      )}
    >
      <CheckboxPrimitive.Root
        id={id}
        checked={checked}
        onCheckedChange={(state) => onCheckedChange(state === true)}
        className="mt-0.5 grid size-5 shrink-0 cursor-pointer place-items-center bg-void ring-1 ring-inset ring-line-strong outline-none transition-colors focus-visible:ring-2 focus-visible:ring-neon-yellow data-[state=checked]:bg-neon-green data-[state=checked]:ring-neon-green"
      >
        <CheckboxPrimitive.Indicator>
          <Check aria-hidden className="size-3.5 text-void" />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
      <label
        htmlFor={id}
        className={cn("cursor-pointer text-sm leading-relaxed", checked ? "text-ink-dim line-through decoration-neon-green/60" : "text-ink")}
      >
        {label}
      </label>
    </div>
  )
}
