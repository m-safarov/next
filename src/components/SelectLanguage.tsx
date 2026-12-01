"use client";

import { useLocale } from "next-intl";
import { useRouter } from "next/navigation";

const SelectLanguage = () => {
  const locale = useLocale();
  const router = useRouter();

  const handlechange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    document.cookie = `locale=${e.target.value}; path=/`;
    router.refresh();
  };

  return (
    <select
      value={locale}
      onChange={handlechange}
      className="h-[38px] cursor-pointer rounded-[4px] border-[1px] border-[#CCCCCC] bg-[#FFFFFF] px-[14px] text-[14px] font-semibold text-[#101517] shadow-sm outline-none hover:border-[#000000]"
    >
      <option value="ru">Русский (RU)</option>
      <option value="en">English (EN)</option>
      <option value="tj">Тоҷикӣ (TJ)</option>
    </select>
  );
};

export default SelectLanguage;
