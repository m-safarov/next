import { useTranslations } from "next-intl";

export default function Sayto() {
  const t = useTranslations("Sites");

  return (
    <section className="rounded-[4px] border-[1px] border-[#DCDCDC] bg-[#EAEAEA] p-[24px] shadow-sm sm:px-[40px] sm:py-[32px]">
      <h2 className="mb-[20px] text-[18px] font-bold text-[#101517]">
        {t("title")}
      </h2>

      <div className="flex flex-col gap-[20px]">
        <a
          href="https://tracker-interactive-prototype.vercel.app/sign-in"
          target="_blank"
          className="flex flex-col gap-[14px] border-b-[1px] border-[#D8D8D8] pb-[20px] sm:flex-row sm:items-start sm:gap-[20px]"
        >
          <img
            src="/site1.jpg"
            alt="Tracker"
            className="h-[108px] w-[100%] shrink-0 rounded-[4px] border-[1px] border-[#D0D0D0] object-cover object-top sm:w-[192px]"
          />
          <div>
            <h3 className="text-[16px] font-bold text-[#000000] hover:underline">
              {t("site1Title")} ↗
            </h3>
            <p className="mt-[4px] text-[14px] leading-[1.5] text-[#555555]">
              {t("site1Desc")}
            </p>
          </div>
        </a>

        <a
          href="https://react-mentor-opal.vercel.app/"
          target="_blank"
          className="flex flex-col gap-[14px] border-b-[1px] border-[#D8D8D8] pb-[20px] sm:flex-row sm:items-start sm:gap-[20px]"
        >
          <img
            src="/site2.png"
            alt="DevAtlas"
            className="h-[108px] w-[100%] shrink-0 rounded-[4px] border-[1px] border-[#D0D0D0] object-cover object-top sm:w-[192px]"
          />
          <div>
            <h3 className="text-[16px] font-bold text-[#000000] hover:underline">
              {t("site2Title")} ↗
            </h3>
            <p className="mt-[4px] text-[14px] leading-[1.5] text-[#555555]">
              {t("site2Desc")}
            </p>
          </div>
        </a>

        <a
          href="https://kids-shop-sigma.vercel.app/"
          target="_blank"
          className="flex flex-col gap-[14px] border-b-[1px] border-[#D8D8D8] pb-[20px] sm:flex-row sm:items-start sm:gap-[20px]"
        >
          <img
            src="/site3.png"
            alt="Карапуз"
            className="h-[108px] w-[100%] shrink-0 rounded-[4px] border-[1px] border-[#D0D0D0] object-cover object-top sm:w-[192px]"
          />
          <div>
            <h3 className="text-[16px] font-bold text-[#000000] hover:underline">
              {t("site3Title")} ↗
            </h3>
            <p className="mt-[4px] text-[14px] leading-[1.5] text-[#555555]">
              {t("site3Desc")}
            </p>
          </div>
        </a>

        <a
          href="https://exam-4-beta.vercel.app/"
          target="_blank"
          className="flex flex-col gap-[14px] sm:flex-row sm:items-start sm:gap-[20px]"
        >
          <img
            src="/site4.jpg"
            alt="Fastcart"
            className="h-[108px] w-[100%] shrink-0 rounded-[4px] border-[1px] border-[#D0D0D0] object-cover object-top sm:w-[192px]"
          />
          <div>
            <h3 className="text-[16px] font-bold text-[#000000] hover:underline">
              {t("site4Title")} ↗
            </h3>
            <p className="mt-[4px] text-[14px] leading-[1.5] text-[#555555]">
              {t("site4Desc")}
            </p>
          </div>
        </a>
      </div>
    </section>
  );
}
