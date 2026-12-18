import { Badge } from "@/components/ui/Badge"
import { useLanguage } from "@/i18n"
import { VERIFICATION_STATUS_ICONS } from "@/shared/constants/icons"
import { VERIFICATION_STATUS_LABELS, type VerificationStatus } from "@/shared/types"
import { VERIFICATION_TONES } from "@/shared/types/constants"

export type VerificationBadgeProps = {
  status: VerificationStatus
  className?: string
}

export function VerificationBadge({ status, className }: VerificationBadgeProps) {
  const { pick } = useLanguage()
  const Icon = VERIFICATION_STATUS_ICONS[status]

  return (
    <Badge tone={VERIFICATION_TONES[status]} className={className}>
      <Icon aria-hidden />
      {pick(VERIFICATION_STATUS_LABELS[status])}
    </Badge>
  )
}
