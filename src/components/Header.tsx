import Link from "next/link"
import { useTranslations } from "next-intl"
import LanguageSelect from "./LanguageSelect"

export default function Header() {
  const t = useTranslations("Nav")

  return (
    <header className="w-[100%] border-b-[1px] border-[#E5E5E5] bg-[#FFFFFF]">
      <div className="m-auto flex min-h-[80px] max-w-[1200px] flex-wrap items-center justify-between gap-[16px] px-[20px] py-[12px]">
        <Link href="/" className="text-[22px] font-bold text-[#1F1F1F]">
          {t("brand")}
        </Link>

        <nav className="flex items-center gap-[32px] text-[16px] font-medium text-[#333333]">
          <Link href="/" className="hover:text-[#6F4E37]">
            {t("home")}
          </Link>
          <Link href="/About" className="hover:text-[#6F4E37]">
            {t("about")}
          </Link>
          <Link href="/FAQ" className="hover:text-[#6F4E37]">
            {t("faq")}
          </Link>
        </nav>

        <LanguageSelect />
      </div>
    </header>
  )
}
