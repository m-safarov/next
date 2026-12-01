import Link from "next/link"
import { useTranslations } from "next-intl"

export default function HoursSection() {
  const t = useTranslations("Home")

  return (
    <section className="mt-[70px] rounded-[16px] bg-[#F3EFEA] p-[32px]">
      <div className="flex flex-col justify-between gap-[24px] md:flex-row md:items-center">
        <div>
          <h2 className="text-[28px] font-bold text-[#1F1F1F]">
            {t("hoursTitle")}
          </h2>
          <p className="mt-[10px] max-w-[560px] text-[15px] leading-[1.6] text-[#666666]">
            {t("hoursDesc")}
          </p>
          <p className="mt-[16px] text-[15px] font-bold text-[#6F4E37]">
            {t("hoursTime")} · {t("hoursAddress")}
          </p>
        </div>

        <Link
          href="/FAQ"
          className="inline-block w-fit rounded-[8px] bg-[#1F1F1F] px-[24px] py-[14px] text-[15px] font-semibold text-[#FFFFFF] hover:bg-[#333333]"
        >
          {t("hoursButton")}
        </Link>
      </div>
    </section>
  )
}
