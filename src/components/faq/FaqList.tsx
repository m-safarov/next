import { useTranslations } from "next-intl"

export default function FaqList() {
  const t = useTranslations("FAQ")

  return (
    <section className="mt-[32px] flex flex-col gap-[16px]">
      <details className="rounded-[12px] border-[1px] border-[#E5E5E5] bg-[#FFFFFF] p-[20px]">
        <summary className="cursor-pointer text-[18px] font-bold text-[#1F1F1F]">
          {t("q1")}
        </summary>
        <p className="mt-[12px] text-[15px] leading-[1.6] text-[#666666]">
          {t("a1")}
        </p>
      </details>

      <details className="rounded-[12px] border-[1px] border-[#E5E5E5] bg-[#FFFFFF] p-[20px]">
        <summary className="cursor-pointer text-[18px] font-bold text-[#1F1F1F]">
          {t("q2")}
        </summary>
        <p className="mt-[12px] text-[15px] leading-[1.6] text-[#666666]">
          {t("a2")}
        </p>
      </details>

      <details className="rounded-[12px] border-[1px] border-[#E5E5E5] bg-[#FFFFFF] p-[20px]">
        <summary className="cursor-pointer text-[18px] font-bold text-[#1F1F1F]">
          {t("q3")}
        </summary>
        <p className="mt-[12px] text-[15px] leading-[1.6] text-[#666666]">
          {t("a3")}
        </p>
      </details>

      <details className="rounded-[12px] border-[1px] border-[#E5E5E5] bg-[#FFFFFF] p-[20px]">
        <summary className="cursor-pointer text-[18px] font-bold text-[#1F1F1F]">
          {t("q4")}
        </summary>
        <p className="mt-[12px] text-[15px] leading-[1.6] text-[#666666]">
          {t("a4")}
        </p>
      </details>
    </section>
  )
}
