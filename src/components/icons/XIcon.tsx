import type { ReactNode } from "react";
import { FaXTwitter } from "react-icons/fa6";

export default function XIcon({ children }: { children?: ReactNode }) {
  return (
    <a
      href="https://x.com/safarovvvi8"
      target="_blank"
      className="flex items-center gap-[12px] text-[#000000] hover:opacity-75"
    >
      <FaXTwitter className="h-[22px] w-[22px] shrink-0" />
      {children}
    </a>
  );
}
