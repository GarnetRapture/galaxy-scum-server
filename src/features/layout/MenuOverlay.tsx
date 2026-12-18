import { useState } from "react"
import { NavLink } from "react-router-dom"
import { AnimatePresence, motion, type Variants } from "motion/react"
import { ArrowUpRight, Menu, MessageSquare } from "lucide-react"
import { GalaxyLogo } from "@/components/features"
import { MotionButton } from "@/components/motion"
import {
  Button,
  CopyField,
  Dialog,
  DialogDescription,
  DialogFullscreenContent,
  DialogTitle,
  DialogTrigger,
  ExternalAnchor,
  HudFrame,
  Readout,
  ReadoutList,
} from "@/components/ui"
import { currentVersion } from "@/data/current-version.data"
import { useLanguage } from "@/i18n"
import { ROUTE_ICONS } from "@/shared/constants/icons"
import { EASE_CYBER, STAGGER_MENU } from "@/shared/motion/tokens"
import { GALAXY_SERVER } from "@/shared/types/constants"
import { MAIN_NAV_ROUTES, ROUTES, routeDescriptionKey, routeLabelKey, routeTitleKey, type RouteKey } from "@/shared/types/routes"

const listVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: STAGGER_MENU, delayChildren: 0.12 } },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -48, clipPath: "inset(0 100% 0 0)" },
  visible: { opacity: 1, x: 0, clipPath: "inset(0 0% 0 0)", transition: { duration: 0.7, ease: EASE_CYBER } },
}

export function MenuOverlay() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [focusedKey, setFocusedKey] = useState<RouteKey>(ROUTES.home.key)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="primary" size="sm">
          <Menu aria-hidden />
          <span className="hidden sm:inline">{t("header.menu")}</span>
        </Button>
      </DialogTrigger>
      <DialogFullscreenContent closeLabel={t("common.close")}>
        <div aria-hidden className="cy-nebula fixed inset-0" />
        <div aria-hidden className="cy-starfield fixed inset-0 opacity-70" />
        <HudFrame className="fixed inset-4 sm:inset-6" />
        <div className="relative mx-auto grid min-h-full w-full max-w-shell gap-12 px-6 pt-28 pb-16 sm:px-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-end">
          <nav aria-label={t("header.mainNavigation")} className="flex flex-col gap-6">
            <DialogTitle className="font-mono text-eyebrow uppercase text-neon">{t("menu.kicker")}</DialogTitle>
            <DialogDescription className="sr-only">{t("site.subtitle")}</DialogDescription>
            <motion.ol initial="hidden" animate="visible" variants={listVariants} className="flex flex-col">
              {MAIN_NAV_ROUTES.map((route, index) => {
                const Icon = ROUTE_ICONS[route.key]
                return (
                  <motion.li key={route.key} variants={itemVariants}>
                    <NavLink
                      to={route.path}
                      end={route.path === ROUTES.home.path}
                      onClick={() => setOpen(false)}
                      onMouseEnter={() => setFocusedKey(route.key)}
                      onFocus={() => setFocusedKey(route.key)}
                      className="group flex items-center gap-5 border-b border-line py-4 outline-none focus-visible:bg-neon/10"
                    >
                      <span className="w-10 font-mono text-sm text-neon-violet tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                      <Icon aria-hidden className="size-7 shrink-0 text-ink-mute transition-colors duration-300 group-hover:text-neon group-aria-[current=page]:text-neon" />
                      <span className="font-display text-4xl font-black uppercase text-ink transition-[color,letter-spacing] duration-500 ease-cyber group-hover:tracking-heading group-hover:text-neon group-aria-[current=page]:text-neon">
                        {t(routeLabelKey(route.key))}
                      </span>
                      <ArrowUpRight
                        aria-hidden
                        className="ml-auto size-7 -translate-x-3 text-neon opacity-0 transition-[opacity,translate] duration-500 ease-cyber group-hover:translate-x-0 group-hover:opacity-100"
                      />
                    </NavLink>
                  </motion.li>
                )
              })}
            </motion.ol>
          </nav>

          <motion.aside
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE_CYBER, delay: 0.35 }}
            className="flex flex-col gap-8"
          >
            <GalaxyLogo variant="wordmark" className="hidden w-full max-w-md lg:block" />
            <div className="min-h-32">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={focusedKey}
                  initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
                  transition={{ duration: 0.4, ease: EASE_CYBER }}
                  className="flex flex-col gap-3"
                >
                  <p className="font-display text-2xl font-bold uppercase text-neon">{t(routeTitleKey(focusedKey))}</p>
                  <p className="text-base leading-relaxed text-ink-dim">{t(routeDescriptionKey(focusedKey))}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            <ReadoutList>
              <Readout label={t("version.liveBuild")} value={currentVersion.versionNumber} mono />
              <Readout label={t("serverInfoCard.playStyle")} value={GALAXY_SERVER.PLAY_STYLE} mono />
            </ReadoutList>
            <CopyField
              value={GALAXY_SERVER.SERVER_ADDRESS}
              label={t("common.serverAddress")}
              copyLabel={t("common.copy")}
              copiedLabel={t("common.copied")}
              failedLabel={t("common.copyFailed")}
            />
            <MotionButton className="self-start">
              <Button asChild variant="accent" size="lg">
                <ExternalAnchor href={GALAXY_SERVER.DISCORD_URL}>
                  <MessageSquare aria-hidden />
                  {t("hero.joinDiscord")}
                </ExternalAnchor>
              </Button>
            </MotionButton>
          </motion.aside>
        </div>
      </DialogFullscreenContent>
    </Dialog>
  )
}
