"use client"

import { useLocale } from "next-intl"
import { useRouter } from "next/navigation"

export default function LanguageSelect() {
  const locale = useLocale()
  const router = useRouter()

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    document.cookie = `locale=${e.target.value}; path=/`
    router.refresh()
  }

  return (
    <select
      value={locale}
      onChange={handleChange}
      className="h-[38px] rounded-[8px] border-[1px] border-[#D4D4D4] bg-[#FFFFFF] px-[12px] text-[14px] font-medium text-[#1F1F1F] outline-none"
    >
      <option value="en">EN</option>
      <option value="ru">RU</option>
      <option value="tj">TJ</option>
    </select>
  )
}
