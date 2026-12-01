import { useTranslations } from "next-intl"

export default function FaqContact() {
  const t = useTranslations("FAQ")

  return (
    <section className="mt-[48px] rounded-[16px] bg-[#1F1F1F] p-[32px] text-[#FFFFFF]">
      <h2 className="text-[26px] font-bold">{t("contactTitle")}</h2>
      <p className="mt-[8px] text-[15px] text-[#BDBDBD]">{t("contactDesc")}</p>

      <div className="mt-[20px] flex flex-col gap-[10px] text-[15px] font-semibold md:flex-row md:gap-[32px]">
        <p>{t("contactPhone")}</p>
        <p>{t("contactEmail")}</p>
      </div>
    </section>
  )
}
