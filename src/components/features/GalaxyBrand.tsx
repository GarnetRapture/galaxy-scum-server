import { useLanguage } from "@/i18n"
import { GALAXY_BRAND_ASSETS } from "@/shared/types/constants"
import { cn } from "@/shared/utils/cn"

export function GalaxyMark({ className }: { className?: string }) {
  return (
    <img
      src={GALAXY_BRAND_ASSETS.FAVICON}
      alt=""
      className={cn("size-12 shrink-0 rounded-xl ring-1 ring-line-strong drop-shadow-[0_0_14px_var(--color-neon-violet)]", className)}
    />
  )
}

export type GalaxyLogoProps = {
  variant?: "framed" | "wordmark"
  className?: string
}

export function GalaxyLogo({ variant = "framed", className }: GalaxyLogoProps) {
  const { t } = useLanguage()

  if (variant === "wordmark") {
    return (
      <img
        src={GALAXY_BRAND_ASSETS.WORDMARK}
        alt={t("site.logoAlt")}
        className={cn(
          "aspect-[920/400] object-contain drop-shadow-[0_0_28px_color-mix(in_oklab,var(--color-neon)_45%,transparent)]",
          className,
        )}
      />
    )
  }

  return (
    <div className={cn("drop-shadow-[0_0_36px_color-mix(in_oklab,var(--color-neon-violet)_55%,transparent)]", className)}>
      <div className="cy-chamfer cy-frame relative aspect-[1280/900] overflow-hidden ring-1 ring-inset ring-line-strong">
        <img src={GALAXY_BRAND_ASSETS.LOGO} alt={t("site.logoAlt")} className="size-full object-cover" />
      </div>
    </div>
  )
}
