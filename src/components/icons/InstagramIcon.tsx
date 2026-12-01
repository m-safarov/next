import type { ReactNode } from "react";
import { FaInstagram } from "react-icons/fa6";

export default function InstagramIcon({ children }: { children?: ReactNode }) {
  return (
    <a
      href="https://instagram.com/safarovvv.i8"
      target="_blank"
      className="flex items-center gap-[12px] text-[#000000] hover:opacity-75"
    >
      <FaInstagram className="h-[22px] w-[22px] shrink-0" />
      {children}
    </a>
  );
}
