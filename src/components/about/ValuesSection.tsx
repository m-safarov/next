import { useTranslations } from "next-intl"

export default function ValuesSection() {
  const t = useTranslations("About")

  return (
    <section className="mt-[70px]">
      <h2 className="text-[32px] font-bold text-[#1F1F1F]">
        {t("valuesTitle")}
      </h2>

      <div className="mt-[28px] grid grid-cols-1 gap-[24px] md:grid-cols-3">
        <div className="rounded-[12px] border-[1px] border-[#E5E5E5] bg-[#FFFFFF] p-[24px]">
          <h3 className="text-[20px] font-bold text-[#6F4E37]">
            {t("value1Title")}
          </h3>
          <p className="mt-[10px] text-[14px] leading-[1.6] text-[#666666]">
            {t("value1Desc")}
          </p>
        </div>

        <div className="rounded-[12px] border-[1px] border-[#E5E5E5] bg-[#FFFFFF] p-[24px]">
          <h3 className="text-[20px] font-bold text-[#6F4E37]">
            {t("value2Title")}
          </h3>
          <p className="mt-[10px] text-[14px] leading-[1.6] text-[#666666]">
            {t("value2Desc")}
          </p>
        </div>

        <div className="rounded-[12px] border-[1px] border-[#E5E5E5] bg-[#FFFFFF] p-[24px]">
          <h3 className="text-[20px] font-bold text-[#6F4E37]">
            {t("value3Title")}
          </h3>
          <p className="mt-[10px] text-[14px] leading-[1.6] text-[#666666]">
            {t("value3Desc")}
          </p>
        </div>
      </div>
    </section>
  )
}
