import { useRef, useState } from "react"
import { useReducedMotion } from "motion/react"
import { Button } from "@/components/ui"
import { currentVersion } from "@/data/current-version.data"
import { galaxyRules } from "@/data/galaxy-wiki-content.data"
import { useLanguage } from "@/i18n"
import { gsap, useGSAP } from "@/shared/motion/gsap"
import { GALAXY_SERVER } from "@/shared/types/constants"

const BOOT_STORAGE_KEY = "galaxy-boot-complete"

function readBootPending(): boolean {
  return window.sessionStorage.getItem(BOOT_STORAGE_KEY) === null
}

export function BootSequence() {
  const { t, formatNumber } = useLanguage()
  const reduceMotion = useReducedMotion()
  const overlayRef = useRef<HTMLDivElement>(null)
  const [pending, setPending] = useState(readBootPending)
  const active = pending && reduceMotion !== true

  const completeBoot = () => {
    window.sessionStorage.setItem(BOOT_STORAGE_KEY, "done")
    setPending(false)
  }

  useGSAP(
    () => {
      const overlay = overlayRef.current
      if (!active || overlay === null) {
        return
      }
      gsap
        .timeline({ onComplete: completeBoot })
        .from("[data-boot-line]", { autoAlpha: 0, x: -14, duration: 0.22, stagger: 0.2, ease: "steps(4)" })
        .fromTo("[data-boot-progress]", { scaleX: 0 }, { scaleX: 1, duration: 1.3, ease: "power2.inOut" }, 0)
        .to(overlay, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.75, ease: "expo.inOut" }, "+=0.3")
    },
    { scope: overlayRef, dependencies: [active] },
  )

  if (!active) {
    return null
  }

  const lines = [
    t("boot.handshake", { address: GALAXY_SERVER.SERVER_ADDRESS }),
    t("boot.sync", { version: currentVersion.versionNumber }),
    t("boot.rules", { count: formatNumber(galaxyRules.length) }),
    t("boot.ready"),
  ]

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-live="polite"
      className="cy-grid-bg fixed inset-0 z-100 flex items-center justify-center bg-void [clip-path:inset(0%_0%_0%_0%)]"
    >
      <div className="cy-chamfer cy-frame flex w-[min(92vw,34rem)] flex-col gap-5 bg-panel-strong p-8 ring-1 ring-inset ring-line-strong">
        <p className="cy-glitch font-display text-xl font-black uppercase tracking-label text-neon" data-text={t("boot.title")}>
          {t("boot.title")}
        </p>
        <ol className="grid gap-2 font-mono text-xs text-ink-dim">
          {lines.map((line) => (
            <li key={line} data-boot-line className="flex gap-3">
              <span aria-hidden className="text-neon-violet">&gt;</span>
              {line}
            </li>
          ))}
        </ol>
        <div className="h-1 w-full overflow-hidden bg-deep">
          <div data-boot-progress className="h-full w-full origin-left bg-linear-to-r from-neon via-neon-violet to-nebula-blue" />
        </div>
        <Button variant="ghost" size="sm" className="self-end" onClick={completeBoot}>
          {t("boot.skip")}
        </Button>
      </div>
    </div>
  )
}
