import { useTranslations } from "next-intl";

export default function Intires() {
  const t = useTranslations("Interests");

  return (
    <section className="rounded-[4px] border-[1px] border-[#DCDCDC] bg-[#EAEAEA] p-[24px] shadow-sm sm:px-[40px] sm:py-[32px]">
      <h2 className="mb-[16px] text-[18px] font-bold text-[#101517]">
        {t("title")}
      </h2>

      <div className="flex flex-wrap gap-[8px]">
        <span className="rounded-[4px] border-[1px] border-[#D4D4D4] bg-[#FFFFFF] px-[12px] py-[6px] text-[13px] text-[#101517]">
          Programming
        </span>
        <span className="rounded-[4px] border-[1px] border-[#D4D4D4] bg-[#FFFFFF] px-[12px] py-[6px] text-[13px] text-[#101517]">
          NextJS
        </span>
        <span className="rounded-[4px] border-[1px] border-[#D4D4D4] bg-[#FFFFFF] px-[12px] py-[6px] text-[13px] text-[#101517]">
          HTML
        </span>
        <span className="rounded-[4px] border-[1px] border-[#D4D4D4] bg-[#FFFFFF] px-[12px] py-[6px] text-[13px] text-[#101517]">
          CSS
        </span>
        <span className="rounded-[4px] border-[1px] border-[#D4D4D4] bg-[#FFFFFF] px-[12px] py-[6px] text-[13px] text-[#101517]">
          Git
        </span>
        <span className="rounded-[4px] border-[1px] border-[#D4D4D4] bg-[#FFFFFF] px-[12px] py-[6px] text-[13px] text-[#101517]">
          Frontend
        </span>
        <span className="rounded-[4px] border-[1px] border-[#D4D4D4] bg-[#FFFFFF] px-[12px] py-[6px] text-[13px] text-[#101517]">
          Design
        </span>
        <span className="rounded-[4px] border-[1px] border-[#D4D4D4] bg-[#FFFFFF] px-[12px] py-[6px] text-[13px] text-[#101517]">
          React
        </span>
        <span className="rounded-[4px] border-[1px] border-[#D4D4D4] bg-[#FFFFFF] px-[12px] py-[6px] text-[13px] text-[#101517]">
          Node.js
        </span>
        <span className="rounded-[4px] border-[1px] border-[#D4D4D4] bg-[#FFFFFF] px-[12px] py-[6px] text-[13px] text-[#101517]">
          JavaScript
        </span>
        <span className="rounded-[4px] border-[1px] border-[#D4D4D4] bg-[#FFFFFF] px-[12px] py-[6px] text-[13px] text-[#101517]">
          Web Development
        </span>
      </div>
    </section>
  );
}
