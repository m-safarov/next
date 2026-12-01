import type { Metadata } from "next"
import "./globals.css"
import { NextIntlClientProvider } from "next-intl"
import Header from "../components/Header"
import Footer from "../components/Footer"

export const metadata: Metadata = {
  title: {
    default: "Қаҳвахонаи Саҳар — Қаҳваи тару тоза дар Душанбе",
    template: "%s | Қаҳвахонаи Саҳар",
  },
  description:
    "Меню, таърих, саволҳои маъмул ва соатҳои кории қаҳвахонаи Саҳар дар Душанбе.",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tg">
      <body className="flex min-h-[100vh] flex-col">
        <NextIntlClientProvider>
          <Header />
          <main className="m-auto w-[100%] max-w-[1200px] flex-1 px-[20px] py-[40px]">
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
