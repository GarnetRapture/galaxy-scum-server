import { NavLink } from "react-router-dom"
import { motion } from "motion/react"
import { useLanguage } from "@/i18n"
import { ROUTE_ICONS } from "@/shared/constants/icons"
import { EASE_CYBER, SPRING_INDICATOR } from "@/shared/motion/tokens"
import { MAIN_NAV_ROUTES, ROUTES, routeLabelKey } from "@/shared/types/routes"
import { cn } from "@/shared/utils/cn"

export function NavigationDock() {
  const { t } = useLanguage()

  return (
    <motion.nav
      aria-label={t("nav.dockLabel")}
      initial={{ y: 120, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: EASE_CYBER, delay: 0.3 }}
      className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-3"
      data-print-hidden
    >
      <ul className="cy-chamfer pointer-events-auto flex items-center gap-1 bg-panel-strong/80 p-1.5 ring-1 ring-inset ring-line-strong backdrop-blur-2xl">
        {MAIN_NAV_ROUTES.map((route) => {
          const Icon = ROUTE_ICONS[route.key]
          const label = t(routeLabelKey(route.key))
          return (
            <li key={route.key}>
              <NavLink
                to={route.path}
                end={route.path === ROUTES.home.path}
                aria-label={label}
                className="group relative flex h-12 items-center gap-2 px-3.5 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-neon-yellow lg:px-4"
              >
                {({ isActive }) => (
                  <>
                    {isActive ? (
                      <motion.span layoutId="dock-active" aria-hidden className="cy-chamfer cy-chamfer-sm absolute inset-0 bg-neon shadow-neon" transition={SPRING_INDICATOR} />
                    ) : null}
                    <Icon aria-hidden className={cn("relative size-5 shrink-0 transition-colors duration-300", isActive ? "text-void" : "text-ink-dim group-hover:text-neon")} />
                    <span
                      aria-hidden
                      className={cn(
                        "relative hidden text-xs font-semibold whitespace-nowrap transition-colors duration-300 lg:inline",
                        isActive ? "text-void" : "text-ink-dim group-hover:text-ink",
                      )}
                    >
                      {label}
                    </span>
                  </>
                )}
              </NavLink>
            </li>
          )
        })}
      </ul>
    </motion.nav>
  )
}
