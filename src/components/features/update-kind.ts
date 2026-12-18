import type { UpdateKind } from "@/domains/scum/version/types"
import type { UiTone } from "@/shared/types/constants"

export const UPDATE_KIND_TONES: Record<UpdateKind, UiTone> = {
  major: "violet",
  minor: "yellow",
  hotfix: "neon",
}
