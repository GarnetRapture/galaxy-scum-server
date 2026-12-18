import { Avatar as AvatarPrimitive } from "radix-ui"
import { cn } from "@/shared/utils/cn"

const avatarSizeClasses = {
  sm: "size-10 text-xs",
  md: "size-12 text-sm",
  lg: "size-14 text-base",
} as const

export type AvatarProps = {
  fallback: string
  src?: string
  alt?: string
  size?: keyof typeof avatarSizeClasses
  className?: string
}

export function Avatar({ fallback, src, alt, size = "md", className }: AvatarProps) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      className={cn(
        "relative inline-flex shrink-0 overflow-hidden bg-neon/10 ring-1 ring-inset ring-neon/50 [clip-path:polygon(25%_0,75%_0,100%_50%,75%_100%,25%_100%,0_50%)]",
        avatarSizeClasses[size],
        className,
      )}
    >
      {src === undefined ? null : <AvatarPrimitive.Image src={src} alt={alt ?? fallback} className="size-full object-cover" />}
      <AvatarPrimitive.Fallback className="grid size-full place-items-center font-display font-bold tracking-label text-neon">
        {fallback}
      </AvatarPrimitive.Fallback>
    </AvatarPrimitive.Root>
  )
}
