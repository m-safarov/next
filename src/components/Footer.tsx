import { useTranslations } from "next-intl"

export default function Footer() {
  const t = useTranslations("Footer")

  return (
    <footer className="mt-[80px] w-[100%] bg-[#1F1F1F] text-[#FFFFFF]">
      <div className="m-auto flex max-w-[1200px] flex-col justify-between gap-[16px] px-[20px] py-[36px] md:flex-row md:items-center">
        <div>
          <h2 className="text-[20px] font-bold">{t("brand")}</h2>
          <p className="mt-[6px] text-[14px] text-[#BDBDBD]">{t("address")}</p>
        </div>

        <div className="text-[14px] text-[#BDBDBD] md:text-right">
          <p>{t("hours")}</p>
          <p className="mt-[6px]">{t("rights")}</p>
        </div>
      </div>
    </footer>
  )
}
