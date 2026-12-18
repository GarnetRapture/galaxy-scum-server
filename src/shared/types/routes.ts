/**
 * 라우트 타입 정의 및 설정
 */

export type RouteKey =
  | "home"
  | "guides"
  | "wiki"
  | "guideDetail"
  | "serverInfo"
  | "beginner"
  | "events"
  | "notFound"
  | "serverError"

export type RouteConfig = {
  key: RouteKey
  path: string
  inNav: boolean
  inFooter: boolean
}

export const ROUTES: Record<RouteKey, RouteConfig> = {
  home: { key: "home", path: "/", inNav: true, inFooter: true },
  guides: { key: "guides", path: "/guides", inNav: true, inFooter: true },
  wiki: { key: "wiki", path: "/wiki", inNav: true, inFooter: true },
  guideDetail: { key: "guideDetail", path: "/guides/:guideId", inNav: false, inFooter: false },
  serverInfo: { key: "serverInfo", path: "/server-info", inNav: true, inFooter: true },
  beginner: { key: "beginner", path: "/beginner", inNav: true, inFooter: true },
  events: { key: "events", path: "/events", inNav: true, inFooter: true },
  notFound: { key: "notFound", path: "*", inNav: false, inFooter: false },
  serverError: { key: "serverError", path: "/error", inNav: false, inFooter: false },
}

const ROUTE_ORDER: readonly RouteKey[] = ["home", "beginner", "serverInfo", "guides", "wiki", "events"]

export const MAIN_NAV_ROUTES: RouteConfig[] = ROUTE_ORDER.map((key) => ROUTES[key]).filter((route) => route.inNav)

export const FOOTER_ROUTES: RouteConfig[] = ROUTE_ORDER.map((key) => ROUTES[key]).filter((route) => route.inFooter)

export function routeLabelKey(key: RouteKey): string {
  return `routes.${key}.label`
}

export function routeTitleKey(key: RouteKey): string {
  return `routes.${key}.title`
}

export function routeDescriptionKey(key: RouteKey): string {
  return `routes.${key}.description`
}

export function guideDetailPath(slug: string): string {
  return ROUTES.guideDetail.path.replace(":guideId", slug)
}
