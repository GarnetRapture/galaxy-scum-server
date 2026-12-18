import { cn } from "@/shared/utils/cn"

export type HeaderMediaProps = {
  src: string
  alt: string
  fit?: "cover" | "contain"
  className?: string
}

export function HeaderMedia({ src, alt, fit = "cover", className }: HeaderMediaProps) {
  return (
    <div className={cn("cy-chamfer cy-frame relative hidden aspect-[4/3] w-[22rem] overflow-hidden bg-deep ring-1 ring-inset ring-line-strong lg:block", className)}>
      <img src={src} alt={alt} className={cn("size-full", fit === "cover" ? "object-cover" : "object-contain p-10")} />
      <div aria-hidden className="absolute inset-0 bg-linear-to-t from-void/70 to-transparent" />
    </div>
  )
}
