import { useTranslations } from "next-intl"

export default function TeamSection() {
  const t = useTranslations("About")

  return (
    <section className="mt-[70px]">
      <h2 className="text-[32px] font-bold text-[#1F1F1F]">{t("teamTitle")}</h2>

      <div className="mt-[28px] grid grid-cols-1 gap-[24px] md:grid-cols-3">
        <div className="rounded-[12px] bg-[#F3EFEA] p-[24px]">
          <h3 className="text-[20px] font-bold text-[#1F1F1F]">
            {t("team1Name")}
          </h3>
          <p className="mt-[4px] text-[14px] font-semibold text-[#6F4E37]">
            {t("team1Role")}
          </p>
          <p className="mt-[12px] text-[14px] leading-[1.6] text-[#666666]">
            {t("team1Bio")}
          </p>
        </div>

        <div className="rounded-[12px] bg-[#F3EFEA] p-[24px]">
          <h3 className="text-[20px] font-bold text-[#1F1F1F]">
            {t("team2Name")}
          </h3>
          <p className="mt-[4px] text-[14px] font-semibold text-[#6F4E37]">
            {t("team2Role")}
          </p>
          <p className="mt-[12px] text-[14px] leading-[1.6] text-[#666666]">
            {t("team2Bio")}
          </p>
        </div>

        <div className="rounded-[12px] bg-[#F3EFEA] p-[24px]">
          <h3 className="text-[20px] font-bold text-[#1F1F1F]">
            {t("team3Name")}
          </h3>
          <p className="mt-[4px] text-[14px] font-semibold text-[#6F4E37]">
            {t("team3Role")}
          </p>
          <p className="mt-[12px] text-[14px] leading-[1.6] text-[#666666]">
            {t("team3Bio")}
          </p>
        </div>
      </div>
    </section>
  )
}
