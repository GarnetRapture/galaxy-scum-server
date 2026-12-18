import { useState } from "react"
import { Link } from "react-router-dom"
import { useTheme } from "next-themes"
import { motion, useMotionValueEvent, useScroll } from "motion/react"
import { Languages, Moon, Search, Sun } from "lucide-react"
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui"
import { GalaxyMark } from "@/components/features"
import { isLocaleCode, SUPPORTED_LOCALES, useLanguage } from "@/i18n"
import { EASE_CYBER } from "@/shared/motion/tokens"
import { useCommandPaletteStore } from "@/shared/store/command-palette"
import { ROUTES } from "@/shared/types/routes"
import { MenuOverlay } from "./MenuOverlay"

const HEADER_HIDE_OFFSET = 160

export function Header() {
  const { t, language, setLanguage } = useLanguage()
  const { resolvedTheme, setTheme } = useTheme()
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const openCommandPalette = useCommandPaletteStore((state) => state.setOpen)
  const isDark = resolvedTheme !== "light"

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0
    setHidden(latest > previous && latest > HEADER_HIDE_OFFSET)
  })

  const handleLanguageChange = (value: string) => {
    if (isLocaleCode(value)) {
      setLanguage(value)
    }
  }

  return (
    <motion.header
      className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4"
      animate={{ y: hidden ? "-130%" : "0%" }}
      transition={{ duration: 0.45, ease: EASE_CYBER }}
    >
      <div className="mx-auto flex h-(--cy-header-height) w-full max-w-shell items-center justify-between gap-3">
        <Link
          to={ROUTES.home.path}
          className="cy-chamfer group pointer-events-auto flex min-w-0 items-center gap-3 bg-panel-strong/70 py-1.5 pr-5 pl-1.5 ring-1 ring-inset ring-line backdrop-blur-2xl"
          aria-label={t("header.homeLabel")}
        >
          <GalaxyMark className="size-11" />
          <span className="flex min-w-0 flex-col">
            <span className="cy-glitch font-display text-base font-black uppercase tracking-heading text-neon" data-text={t("site.title")}>
              {t("site.title")}
            </span>
            <span className="hidden truncate font-mono text-xs tracking-label text-ink-mute md:block">{t("site.subtitle")}</span>
          </span>
        </Link>

        <div className="cy-chamfer pointer-events-auto flex items-center gap-1 bg-panel-strong/70 p-1.5 ring-1 ring-inset ring-line backdrop-blur-2xl">
          <Button variant="ghost" size="sm" onClick={() => openCommandPalette(true)} aria-keyshortcuts="Control+K Meta+K" aria-label={t("header.commandPalette")}>
            <Search aria-hidden />
            <span className="hidden md:inline">{t("header.commandPalette")}</span>
            <kbd className="hidden bg-deep px-1.5 font-mono text-xs text-ink-mute ring-1 ring-inset ring-line md:inline">{t("header.shortcut")}</kbd>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" aria-label={t("header.language")}>
                <Languages aria-hidden />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>{t("header.language")}</DropdownMenuLabel>
              <DropdownMenuRadioGroup value={language} onValueChange={handleLanguageChange}>
                {SUPPORTED_LOCALES.map((locale) => (
                  <DropdownMenuRadioItem key={locale} value={locale}>
                    {t(`language.${locale}`)}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label={t("header.themeToggle")}
          >
            {isDark ? <Sun aria-hidden /> : <Moon aria-hidden />}
          </Button>
          <MenuOverlay />
        </div>
      </div>
    </motion.header>
  )
}
