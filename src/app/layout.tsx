import { SiteDocument } from "@/src/components/ui/layout"
import localFont from "next/font/local"
import { cookies } from "next/headers"
import { LanguageProvider } from "../components/Language"
import "@fortawesome/fontawesome-free/css/fontawesome.min.css"
import "@fortawesome/fontawesome-free/css/solid.min.css"
import "@fortawesome/fontawesome-free/css/regular.min.css"
import "./globals.css"
import "./catalog.css"

const manrope = localFont({ src: "../../public/Manrope.ttf", weight: "200 800", display: "swap" })

export const metadata = { title: "Кадр · Кино в Душанбе", description: "Афиша и бронирование мест в Душанбе" }

export default async function RootLayout({ children }: {children: React.ReactNode}) {
  const jar = await cookies()
  const value = jar.get("locale")?.value
  const theme = jar.get("theme")?.value === "light" ? "light" : "dark"
  const lang = value === "en" || value === "tg" ? value : "ru"
  return <SiteDocument lang={lang} theme={theme} font={manrope.className}>
    <LanguageProvider initial={lang}>{children}</LanguageProvider>
  </SiteDocument>
}
