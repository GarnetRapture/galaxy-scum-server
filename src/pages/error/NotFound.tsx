import { Link } from "react-router-dom"
import { Home, Search } from "lucide-react"
import { Button } from "@/components/ui"
import { ErrorScreen } from "@/features/error/ErrorScreen"
import { PageMeta } from "@/features/layout/PageMeta"
import { useLanguage } from "@/i18n"
import { ROUTES } from "@/shared/types/routes"

export function NotFoundPage() {
  const { t } = useLanguage()

  return (
    <>
      <PageMeta route="notFound" />
      <ErrorScreen
        code="404"
        title={t("errorPage.notFoundTitle")}
        description={t("errorPage.notFoundDesc")}
        actions={
          <>
            <Button asChild variant="primary">
              <Link to={ROUTES.home.path}>
                <Home aria-hidden />
                {t("errorPage.notFoundBackHome")}
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to={ROUTES.guides.path}>
                <Search aria-hidden />
                {t("errorPage.notFoundSearchGuides")}
              </Link>
            </Button>
          </>
        }
      />
    </>
  )
}

export default NotFoundPage
