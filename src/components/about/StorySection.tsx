import { useTranslations } from "next-intl"

export default function StorySection() {
  const t = useTranslations("About")

  return (
    <section className="grid grid-cols-1 items-center gap-[40px] md:grid-cols-2">
      <div>
        <span className="inline-block rounded-[20px] bg-[#F3EFEA] px-[14px] py-[6px] text-[13px] font-semibold text-[#6F4E37]">
          {t("storyTag")}
        </span>
        <h1 className="mt-[14px] text-[36px] font-bold text-[#1F1F1F]">
          {t("storyTitle")}
        </h1>
        <p className="mt-[16px] text-[16px] leading-[1.6] text-[#666666]">
          {t("storyText1")}
        </p>
        <p className="mt-[12px] text-[16px] leading-[1.6] text-[#666666]">
          {t("storyText2")}
        </p>
      </div>

      <img
        src="/coffee.jpg"
        alt="Sahar Coffee Story"
        className="h-[340px] w-[100%] rounded-[16px] object-cover"
      />
    </section>
  )
}
