import { useEffect, useId, useState, type KeyboardEvent as ReactKeyboardEvent } from "react"
import { Link, useNavigate } from "react-router-dom"
import { CornerDownLeft, Search, SearchX, type LucideIcon } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui"
import { guidesData } from "@/data/guides.data"
import { scumWikiHubSections } from "@/data/scum-wiki-hub.data"
import { useLanguage } from "@/i18n"
import { getCategoryIcon, ROUTE_ICONS } from "@/shared/constants/icons"
import { useCommandPaletteStore } from "@/shared/store/command-palette"
import { guideDetailPath, MAIN_NAV_ROUTES, ROUTES, routeDescriptionKey, routeLabelKey } from "@/shared/types/routes"
import { cn } from "@/shared/utils/cn"
import { isInternalPath } from "@/shared/utils/internal-path"

const COMMAND_GROUPS = ["pages", "guides", "wiki"] as const

type CommandGroup = (typeof COMMAND_GROUPS)[number]

type CommandEntry = {
  id: string
  group: CommandGroup
  label: string
  hint: string
  path: string
  icon: LucideIcon
}

export function CommandPalette() {
  const { t, pick } = useLanguage()
  const navigate = useNavigate()
  const listId = useId()
  const open = useCommandPaletteStore((state) => state.open)
  const setOpen = useCommandPaletteStore((state) => state.setOpen)
  const toggle = useCommandPaletteStore((state) => state.toggle)
  const [query, setQuery] = useState("")
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        toggle()
      }
    }
    window.addEventListener("keydown", handleShortcut)
    return () => window.removeEventListener("keydown", handleShortcut)
  }, [toggle])

  const normalizedQuery = query.trim().toLowerCase()
  const matchesQuery = (entry: CommandEntry) =>
    normalizedQuery.length === 0 || entry.label.toLowerCase().includes(normalizedQuery) || entry.hint.toLowerCase().includes(normalizedQuery)

  const entries: CommandEntry[] = [
    ...MAIN_NAV_ROUTES.map((route) => ({
      id: `route-${route.key}`,
      group: "pages" as const,
      label: t(routeLabelKey(route.key)),
      hint: t(routeDescriptionKey(route.key)),
      path: route.path,
      icon: ROUTE_ICONS[route.key],
    })),
    ...guidesData.map((guide) => ({
      id: `guide-${guide.id}`,
      group: "guides" as const,
      label: pick(guide.title),
      hint: pick(guide.summary),
      path: guideDetailPath(guide.slug),
      icon: getCategoryIcon(guide.category),
    })),
    ...scumWikiHubSections.map((section) => ({
      id: `wiki-${section.id}`,
      group: "wiki" as const,
      label: pick(section.title),
      hint: section.sourceTitle,
      path: isInternalPath(section.sourceUrl) ? section.sourceUrl : ROUTES.wiki.path,
      icon: section.icon,
    })),
  ].filter(matchesQuery)

  const activeEntry = entries[Math.min(activeIndex, entries.length - 1)]

  const handleOpenChange = (next: boolean) => {
    setOpen(next)
    if (!next) {
      setQuery("")
      setActiveIndex(0)
    }
  }

  const openEntry = (entry: CommandEntry) => {
    handleOpenChange(false)
    void navigate(entry.path)
  }

  const handleInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault()
      setActiveIndex((index) => Math.min(index + 1, entries.length - 1))
    }
    if (event.key === "ArrowUp") {
      event.preventDefault()
      setActiveIndex((index) => Math.max(index - 1, 0))
    }
    if (event.key === "Enter" && activeEntry !== undefined) {
      event.preventDefault()
      openEntry(activeEntry)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent closeLabel={t("common.close")} className="top-[18%] max-w-2xl translate-y-0 gap-0 p-0">
        <DialogTitle className="sr-only">{t("command.label")}</DialogTitle>
        <DialogDescription className="sr-only">{t("command.hint")}</DialogDescription>
        <div className="flex items-center gap-3 border-b border-line px-5 py-4 pr-14">
          <Search aria-hidden className="size-5 shrink-0 text-neon" />
          <input
            role="combobox"
            aria-expanded
            aria-controls={listId}
            aria-activedescendant={activeEntry === undefined ? undefined : `${listId}-${activeEntry.id}`}
            aria-label={t("command.label")}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActiveIndex(0)
            }}
            onKeyDown={handleInputKeyDown}
            placeholder={t("command.placeholder")}
            className="w-full bg-transparent text-lg text-ink outline-none placeholder:text-ink-mute"
          />
        </div>
        <div className="max-h-[56dvh] overflow-y-auto p-3">
          {entries.length === 0 ? (
            <p className="flex items-center justify-center gap-3 py-12 text-base text-ink-dim">
              <SearchX aria-hidden className="size-5 text-neon-violet" />
              {t("command.empty")}
            </p>
          ) : (
            <ul id={listId} role="listbox" aria-label={t("command.label")} className="flex flex-col gap-1">
              {COMMAND_GROUPS.map((group) => {
                const groupEntries = entries.filter((entry) => entry.group === group)
                if (groupEntries.length === 0) {
                  return null
                }
                return (
                  <li key={group} role="presentation" className="flex flex-col gap-1">
                    <p className="px-3 pt-3 pb-1 font-mono text-xs uppercase tracking-label text-ink-mute">{t(`command.groups.${group}`)}</p>
                    <ul role="presentation" className="flex flex-col gap-1">
                      {groupEntries.map((entry) => {
                        const Icon = entry.icon
                        const selected = entry.id === activeEntry?.id
                        return (
                          <li key={entry.id} role="presentation">
                            <Link
                              id={`${listId}-${entry.id}`}
                              role="option"
                              aria-selected={selected}
                              to={entry.path}
                              onClick={() => handleOpenChange(false)}
                              onMouseEnter={() => setActiveIndex(entries.indexOf(entry))}
                              className={cn(
                                "cy-chamfer cy-chamfer-sm flex items-center gap-4 px-3 py-3 transition-colors duration-200",
                                selected ? "bg-neon text-void" : "text-ink hover:bg-neon/10",
                              )}
                            >
                              <Icon aria-hidden className={cn("size-5 shrink-0", selected ? "text-void" : "text-neon")} />
                              <span className="flex min-w-0 flex-col">
                                <span className="truncate text-base font-semibold">{entry.label}</span>
                                <span className={cn("truncate text-xs", selected ? "text-void/80" : "text-ink-mute")}>{entry.hint}</span>
                              </span>
                              {selected ? <CornerDownLeft aria-hidden className="ml-auto size-4 shrink-0" /> : null}
                            </Link>
                          </li>
                        )
                      })}
                    </ul>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
        <p className="border-t border-line px-5 py-3 font-mono text-xs text-ink-mute">{t("command.hint")}</p>
      </DialogContent>
    </Dialog>
  )
}
