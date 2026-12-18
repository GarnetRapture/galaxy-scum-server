import type { ComponentProps } from "react"

export type ExternalAnchorProps = Omit<ComponentProps<"a">, "target" | "rel"> & {
  href: string
}

export function ExternalAnchor({ children, ...props }: ExternalAnchorProps) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  )
}
