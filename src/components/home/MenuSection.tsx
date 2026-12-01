import { useTranslations } from "next-intl"

export default function MenuSection() {
  const t = useTranslations("Home")

  return (
    <section className="mt-[70px]">
      <h2 className="text-[32px] font-bold text-[#1F1F1F]">{t("menuTitle")}</h2>
      <p className="mt-[8px] text-[15px] text-[#666666]">{t("menuSubtitle")}</p>

      <div className="mt-[28px] grid grid-cols-1 gap-[24px] md:grid-cols-3">
        <div className="rounded-[12px] border-[1px] border-[#E5E5E5] bg-[#FFFFFF] p-[24px]">
          <h3 className="text-[20px] font-bold text-[#1F1F1F]">
            {t("item1Name")}
          </h3>
          <p className="mt-[10px] text-[14px] leading-[1.5] text-[#666666]">
            {t("item1Desc")}
          </p>
          <p className="mt-[20px] text-[18px] font-bold text-[#6F4E37]">
            {t("item1Price")}
          </p>
        </div>

        <div className="rounded-[12px] border-[1px] border-[#E5E5E5] bg-[#FFFFFF] p-[24px]">
          <h3 className="text-[20px] font-bold text-[#1F1F1F]">
            {t("item2Name")}
          </h3>
          <p className="mt-[10px] text-[14px] leading-[1.5] text-[#666666]">
            {t("item2Desc")}
          </p>
          <p className="mt-[20px] text-[18px] font-bold text-[#6F4E37]">
            {t("item2Price")}
          </p>
        </div>

        <div className="rounded-[12px] border-[1px] border-[#E5E5E5] bg-[#FFFFFF] p-[24px]">
          <h3 className="text-[20px] font-bold text-[#1F1F1F]">
            {t("item3Name")}
          </h3>
          <p className="mt-[10px] text-[14px] leading-[1.5] text-[#666666]">
            {t("item3Desc")}
          </p>
          <p className="mt-[20px] text-[18px] font-bold text-[#6F4E37]">
            {t("item3Price")}
          </p>
        </div>
      </div>
    </section>
  )
}
