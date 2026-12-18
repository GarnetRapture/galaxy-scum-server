import type { ReactNode } from "react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ThemeProvider } from "next-themes"
import { MotionConfig } from "motion/react"
import { CursorReticle, ScrollProgress, SmoothScroll } from "@/components/motion"
import { Toaster } from "@/components/ui"
import { BootSequence } from "@/features/boot/BootSequence"
import { API_CONFIG } from "@/shared/types/constants"
import { CommandPalette } from "./CommandPalette"
import { Footer } from "./Footer"
import { Header } from "./Header"
import { NavigationDock } from "./NavigationDock"

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: API_CONFIG.CACHE_MAX_AGE,
      gcTime: API_CONFIG.CACHE_GC_TIME,
      retry: API_CONFIG.RETRIES,
    },
  },
})

export function Layout({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <QueryClientProvider client={queryClient}>
        <MotionConfig reducedMotion="user">
          <SmoothScroll>
            <div className="relative isolate flex min-h-dvh flex-col overflow-x-clip bg-void pb-24 text-ink">
              <div aria-hidden className="pointer-events-none fixed inset-0 -z-10" data-print-hidden>
                <div className="cy-nebula absolute inset-0 opacity-70" />
                <div className="cy-starfield absolute inset-0 opacity-60" />
              </div>
              <ScrollProgress />
              <Header />
              <main id="main-content" className="relative flex-1">
                {children}
              </main>
              <Footer />
            </div>
            <NavigationDock />
            <CommandPalette />
            <div aria-hidden className="cy-scanlines" data-print-hidden />
            <div aria-hidden className="cy-grain" data-print-hidden />
            <CursorReticle />
            <BootSequence />
            <Toaster expand richColors />
          </SmoothScroll>
        </MotionConfig>
      </QueryClientProvider>
    </ThemeProvider>
  )
}
