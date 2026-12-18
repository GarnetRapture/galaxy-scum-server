import { Link } from "react-router-dom"
import { Home, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui"
import { ErrorScreen } from "@/features/error/ErrorScreen"
import { PageMeta } from "@/features/layout/PageMeta"
import { useLanguage } from "@/i18n"
import { ROUTES } from "@/shared/types/routes"

export function ServerErrorPage() {
  const { t } = useLanguage()

  return (
    <>
      <PageMeta route="serverError" />
      <ErrorScreen
        code="500"
        title={t("errorPage.serverErrorTitle")}
        description={`${t("errorPage.serverErrorDesc1")} ${t("errorPage.serverErrorDesc2")}`}
        actions={
          <>
            <Button variant="primary" onClick={() => window.location.reload()}>
              <RefreshCw aria-hidden />
              {t("errorPage.serverErrorRefresh")}
            </Button>
            <Button asChild variant="outline">
              <Link to={ROUTES.home.path}>
                <Home aria-hidden />
                {t("errorPage.notFoundBackHome")}
              </Link>
            </Button>
          </>
        }
      />
    </>
  )
}

export default ServerErrorPage
