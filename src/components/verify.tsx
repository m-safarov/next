import { useTranslations } from "next-intl";
import InstagramIcon from "@/src/components/icons/InstagramIcon";
import TelegramIcon from "@/src/components/icons/TelegramIcon";
import ThreadsIcon from "@/src/components/icons/ThreadsIcon";
import XIcon from "@/src/components/icons/XIcon";
import GithubIcon from "@/src/components/icons/GithubIcon";
import VerifiedIcon from "@/src/components/icons/VerifiedIcon";

export default function Verify() {
  const t = useTranslations("Verify");

  return (
    <section className="rounded-[4px] border-[1px] border-[#DCDCDC] bg-[#EAEAEA] p-[24px] shadow-sm sm:px-[40px] sm:py-[32px]">
      <h2 className="mb-[16px] text-[18px] font-bold text-[#101517]">
        {t("title")}
      </h2>

      <div>
        <div className="border-b-[1px] border-[#D8D8D8] py-[14px]">
          <InstagramIcon>
            <div>
              <div className="flex items-center gap-[6px]">
                <span className="text-[14px] font-bold text-[#101517]">
                  Instagram
                </span>
                <VerifiedIcon />
              </div>
              <p className="text-[14px] text-[#555555]">
                instagram.com/safarovvv.i8
              </p>
            </div>
          </InstagramIcon>
        </div>

        <div className="border-b-[1px] border-[#D8D8D8] py-[14px]">
          <TelegramIcon>
            <div>
              <div className="flex items-center gap-[6px]">
                <span className="text-[14px] font-bold text-[#101517]">
                  Telegram
                </span>
                <VerifiedIcon />
              </div>
              <p className="text-[14px] text-[#555555]">t.me/safarovvvi8</p>
            </div>
          </TelegramIcon>
        </div>

        <div className="border-b-[1px] border-[#D8D8D8] py-[14px]">
          <ThreadsIcon>
            <div>
              <div className="flex items-center gap-[6px]">
                <span className="text-[14px] font-bold text-[#101517]">
                  Threads
                </span>
                <VerifiedIcon />
              </div>
              <p className="text-[14px] text-[#555555]">
                threads.net/@safarovvv.i8
              </p>
            </div>
          </ThreadsIcon>
        </div>

        <div className="border-b-[1px] border-[#D8D8D8] py-[14px]">
          <XIcon>
            <div>
              <div className="flex items-center gap-[6px]">
                <span className="text-[14px] font-bold text-[#101517]">X</span>
                <VerifiedIcon />
              </div>
              <p className="text-[14px] text-[#555555]">x.com/safarovvvi8</p>
            </div>
          </XIcon>
        </div>

        <div className="pt-[14px]">
          <GithubIcon>
            <div>
              <div className="flex items-center gap-[6px]">
                <span className="text-[14px] font-bold text-[#101517]">
                  GitHub
                </span>
                <VerifiedIcon />
              </div>
              <p className="text-[14px] text-[#555555]">github.com/m-safarov</p>
            </div>
          </GithubIcon>
        </div>
      </div>
    </section>
  );
}
