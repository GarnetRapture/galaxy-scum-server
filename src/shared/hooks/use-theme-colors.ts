import { useEffect, useState } from "react"
import { useTheme } from "next-themes"

const THEME_COLOR_TOKENS = {
  neonViolet: "--color-neon-violet",
  nebulaBlue: "--color-nebula-blue",
  nebulaCore: "--color-nebula-core",
  star: "--color-star",
  void: "--color-void",
} as const

export type ThemeColors = Record<keyof typeof THEME_COLOR_TOKENS, string>

function readThemeColors(): ThemeColors {
  const styles = getComputedStyle(document.documentElement)
  const read = (token: string) => styles.getPropertyValue(token).trim()
  return {
    neonViolet: read(THEME_COLOR_TOKENS.neonViolet),
    nebulaBlue: read(THEME_COLOR_TOKENS.nebulaBlue),
    nebulaCore: read(THEME_COLOR_TOKENS.nebulaCore),
    star: read(THEME_COLOR_TOKENS.star),
    void: read(THEME_COLOR_TOKENS.void),
  }
}

export function useThemeColors(): ThemeColors {
  const { resolvedTheme } = useTheme()
  const [colors, setColors] = useState<ThemeColors>(readThemeColors)

  useEffect(() => {
    setColors(readThemeColors())
  }, [resolvedTheme])

  return colors
}
