import { useLanguage } from "@/i18n"
import { routeDescriptionKey, routeTitleKey, type RouteKey } from "@/shared/types/routes"

export function PageMeta({ route, title }: { route: RouteKey; title?: string }) {
  const { t } = useLanguage()
  const pageTitle = title ?? t(routeTitleKey(route))

  return (
    <>
      <title>{t("site.documentTitle", { page: pageTitle })}</title>
      <meta name="description" content={t(routeDescriptionKey(route))} />
    </>
  )
}
