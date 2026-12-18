import { useId } from "react"
import { Search, X } from "lucide-react"
import { Input, Label } from "@/components/ui"
import { cn } from "@/shared/utils/cn"

export type SearchBarProps = {
  value: string
  onValueChange: (value: string) => void
  label: string
  placeholder: string
  clearLabel: string
  className?: string
}

export function SearchBar({ value, onValueChange, label, placeholder, clearLabel, className }: SearchBarProps) {
  const inputId = useId()

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Label htmlFor={inputId}>{label}</Label>
      <div className="relative">
        <Search aria-hidden className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-neon" />
        <Input
          id={inputId}
          type="search"
          value={value}
          onChange={(event) => onValueChange(event.target.value)}
          placeholder={placeholder}
          className="pr-11 pl-11"
        />
        {value.length === 0 ? null : (
          <button
            type="button"
            onClick={() => onValueChange("")}
            aria-label={clearLabel}
            className="absolute top-1/2 right-3 grid size-7 -translate-y-1/2 cursor-pointer place-items-center text-ink-mute transition-colors hover:text-neon-violet"
          >
            <X aria-hidden className="size-4" />
          </button>
        )}
      </div>
    </div>
  )
}
