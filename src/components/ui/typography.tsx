import type { ComponentProps } from "react"

export function Heading({level = 1, ...props}: ComponentProps<"h1"> & {level?: 1 | 2 | 3}) {
  const Tag = level === 1 ? "h1" : level === 2 ? "h2" : "h3"
  return <Tag data-slot="heading" {...props} />
}

export function Paragraph(props: ComponentProps<"p">) {
  return <p data-slot="paragraph" {...props} />
}

type TextProps = React.ComponentPropsWithoutRef<"span"> & {
  as?: "span" | "b" | "strong" | "small" | "em" | "del" | "code"
}

export function Text({ as: Tag = "span", ...props }: TextProps) {
  return <Tag data-slot="text" {...props} />
}

export function ShowTime(props: ComponentProps<"time">) {
  return <time data-slot="time" {...props} />
}

export function Anchor({target, rel, ...props}: ComponentProps<"a">) {
  return <a data-slot="link" target={target} rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)} {...props} />
}
