import type { ReactNode } from "react";
import { FaGithub } from "react-icons/fa6";

export default function GithubIcon({ children }: { children?: ReactNode }) {
  return (
    <a
      href="https://github.com/m-safarov"
      target="_blank"
      className="flex items-center gap-[12px] text-[#000000] hover:opacity-75"
    >
      <FaGithub className="h-[22px] w-[22px] shrink-0" />
      {children}
    </a>
  );
}
