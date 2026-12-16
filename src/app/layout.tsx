import Link from "next/link"
import { ShoppingBag } from "lucide-react"
import "./globals.css"

export const metadata = { title: "Forma — Товары" }

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru">
      <body>
        <header>
          <div className="wrap brand">
            <Link href="/"><ShoppingBag size={32} />Forma</Link>
            <span>Управление магазином</span>
          </div>
        </header>
        <main className="wrap">{children}</main>
      </body>
    </html>
  )
}
