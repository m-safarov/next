import type { ComponentProps, ReactNode } from "react"
import { cn } from "@/src/lib/utils"

type DocumentProps = {
  children: ReactNode
  lang: string
  theme: "dark" | "light"
  font: string
}

export function SiteDocument({ children, lang, theme, font }: DocumentProps) {
  return <html lang={lang} data-theme={theme}>
    <body className={font}>{children}</body>
  </html>
}

export function PageShell({ className, ...props }: ComponentProps<"main">) {
  return <main data-slot="page" className={cn("min-w-0", className)} {...props} />
}

export function PageHeader(props: ComponentProps<"header">) {
  return <header data-slot="page-header" {...props} />
}

export function PageFooter(props: ComponentProps<"footer">) {
  return <footer data-slot="page-footer" {...props} />
}

export function Navigation(props: ComponentProps<"nav">) {
  return <nav data-slot="navigation" {...props} />
}

export function Section(props: ComponentProps<"section">) {
  return <section data-slot="section" {...props} />
}

export function Sidebar(props: ComponentProps<"aside">) {
  return <aside data-slot="sidebar" {...props} />
}

export function Box({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="box" className={cn(className)} {...props} />
}

export function ItemGroup(props: ComponentProps<"ul">) {
  return <ul data-slot="item-group" {...props} />
}

export function Item(props: ComponentProps<"li">) {
  return <li data-slot="item" {...props} />
}

export function CinemaCanvas(props: ComponentProps<"canvas">) {
  return <canvas data-slot="cinema-canvas" {...props} />
}

export function ActionForm(props: ComponentProps<"form">) {
  return <form data-slot="form" {...props} />
}
