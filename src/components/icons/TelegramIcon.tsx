import type { ReactNode } from "react";
import { FaTelegram } from "react-icons/fa6";

export default function TelegramIcon({ children }: { children?: ReactNode }) {
  return (
    <a
      href="https://t.me/safarovvvi8"
      target="_blank"
      className="flex items-center gap-[12px] text-[#000000] hover:opacity-75"
    >
      <FaTelegram className="h-[22px] w-[22px] shrink-0" />
      {children}
    </a>
  );
}
