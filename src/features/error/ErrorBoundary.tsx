import { Component, type ErrorInfo, type ReactNode } from "react"
import { Link } from "react-router-dom"
import { Home, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui"
import { useLanguage } from "@/i18n"
import { ROUTES } from "@/shared/types/routes"
import { ErrorScreen } from "./ErrorScreen"

type ErrorBoundaryProps = {
  children: ReactNode
}

type ErrorBoundaryState = {
  error: Error | null
}

function BoundaryFallback({ error, onReset }: { error: Error; onReset: () => void }) {
  const { t } = useLanguage()

  return (
    <ErrorScreen
      code="ERR"
      title={t("errorPage.boundaryTitle")}
      description={`${t("errorPage.boundaryDesc1")} ${t("errorPage.boundaryDesc2")}`}
      details={import.meta.env.DEV ? error.toString() : undefined}
      actions={
        <>
          <Button asChild variant="primary">
            <Link to={ROUTES.home.path} onClick={onReset}>
              <Home aria-hidden />
              {t("errorPage.boundaryBackHome")}
            </Link>
          </Button>
          <Button variant="outline" onClick={() => window.location.reload()}>
            <RefreshCw aria-hidden />
            {t("errorPage.boundaryRefresh")}
          </Button>
        </>
      }
    />
  )
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { error: null }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error }
  }

  override componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("ErrorBoundary caught:", error, errorInfo.componentStack)
  }

  private readonly resetError = () => {
    this.setState({ error: null })
  }

  override render() {
    if (this.state.error !== null) {
      return <BoundaryFallback error={this.state.error} onReset={this.resetError} />
    }
    return this.props.children
  }
}
