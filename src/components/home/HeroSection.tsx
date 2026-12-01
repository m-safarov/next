import Link from "next/link"
import { useTranslations } from "next-intl"

export default function HeroSection() {
  const t = useTranslations("Home")

  return (
    <section className="grid grid-cols-1 items-center gap-[40px] md:grid-cols-2">
      <div>
        <span className="inline-block rounded-[20px] bg-[#F3EFEA] px-[14px] py-[6px] text-[13px] font-semibold text-[#6F4E37]">
          {t("heroTag")}
        </span>

        <h1 className="mt-[16px] text-[36px] font-bold leading-[1.2] text-[#1F1F1F] md:text-[48px]">
          {t("heroTitle")}
        </h1>

        <p className="mt-[16px] text-[16px] leading-[1.6] text-[#666666]">
          {t("heroDesc")}
        </p>

        <div className="mt-[28px]">
          <Link
            href="/About"
            className="inline-block rounded-[8px] bg-[#6F4E37] px-[24px] py-[14px] text-[15px] font-semibold text-[#FFFFFF] hover:bg-[#5A3D2B]"
          >
            {t("heroButton")}
          </Link>
        </div>
      </div>

      <img
        src="/coffee.jpg"
        alt="Sahar Coffee"
        className="h-[360px] w-[100%] rounded-[16px] object-cover md:h-[420px]"
      />
    </section>
  )
}
