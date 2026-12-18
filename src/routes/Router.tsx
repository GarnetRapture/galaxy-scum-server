import { lazy, Suspense } from "react"
import { HashRouter, Route, Routes, useLocation } from "react-router-dom"
import { AnimatePresence } from "motion/react"
import { PageTransition } from "@/components/motion"
import { Spinner } from "@/components/ui"
import { ErrorBoundary } from "@/features/error/ErrorBoundary"
import { Layout } from "@/features/layout/Layout"
import { LanguageProvider, useLanguage } from "@/i18n"
import { ROUTES } from "@/shared/types/routes"

const HomePage = lazy(() => import("@/pages/home"))
const GuidesPage = lazy(() => import("@/pages/guides"))
const GuideDetailPage = lazy(() => import("@/pages/guides/detail"))
const WikiPage = lazy(() => import("@/pages/wiki"))
const ServerInfoPage = lazy(() => import("@/pages/server-info"))
const BeginnerPage = lazy(() => import("@/pages/beginner"))
const EventsPage = lazy(() => import("@/pages/events"))
const ServerErrorPage = lazy(() => import("@/pages/error/ServerError"))
const NotFoundPage = lazy(() => import("@/pages/error/NotFound"))

function RouteFallback() {
  const { t } = useLanguage()
  return (
    <div className="flex min-h-dvh items-center justify-center">
      <Spinner size="lg" label={t("common.loading")} />
    </div>
  )
}

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait" initial={false}>
      <PageTransition key={location.pathname}>
        <Suspense fallback={<RouteFallback />}>
          <Routes location={location}>
            <Route path={ROUTES.home.path} element={<HomePage />} />
            <Route path={ROUTES.guides.path} element={<GuidesPage />} />
            <Route path={ROUTES.guideDetail.path} element={<GuideDetailPage />} />
            <Route path={ROUTES.wiki.path} element={<WikiPage />} />
            <Route path={ROUTES.serverInfo.path} element={<ServerInfoPage />} />
            <Route path={ROUTES.beginner.path} element={<BeginnerPage />} />
            <Route path={ROUTES.events.path} element={<EventsPage />} />
            <Route path={ROUTES.serverError.path} element={<ServerErrorPage />} />
            <Route path={ROUTES.notFound.path} element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </PageTransition>
    </AnimatePresence>
  )
}

export function Router() {
  return (
    <HashRouter>
      <LanguageProvider>
        <ErrorBoundary>
          <Layout>
            <AnimatedRoutes />
          </Layout>
        </ErrorBoundary>
      </LanguageProvider>
    </HashRouter>
  )
}
