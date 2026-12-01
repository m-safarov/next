import type { ReactNode } from "react";
import { FaThreads } from "react-icons/fa6";

export default function ThreadsIcon({ children }: { children?: ReactNode }) {
  return (
    <a
      href="https://threads.net/@safarovvv.i8"
      target="_blank"
      className="flex items-center gap-[12px] text-[#000000] hover:opacity-75"
    >
      <FaThreads className="h-[22px] w-[22px] shrink-0" />
      {children}
    </a>
  );
}
