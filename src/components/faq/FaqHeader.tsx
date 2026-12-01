import { useTranslations } from "next-intl"

export default function FaqHeader() {
  const t = useTranslations("FAQ")

  return (
    <section className="border-b-[1px] border-[#E5E5E5] pb-[28px]">
      <span className="inline-block rounded-[20px] bg-[#F3EFEA] px-[14px] py-[6px] text-[13px] font-semibold text-[#6F4E37]">
        {t("headerTag")}
      </span>
      <h1 className="mt-[14px] text-[36px] font-bold text-[#1F1F1F]">
        {t("headerTitle")}
      </h1>
      <p className="mt-[10px] max-w-[600px] text-[16px] text-[#666666]">
        {t("headerDesc")}
      </p>
    </section>
  )
}
