const INTERNAL_PATH_PREFIX = "/"

export function isInternalPath(url: string): boolean {
  return url.startsWith(INTERNAL_PATH_PREFIX)
}
