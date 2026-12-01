"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import InstagramIcon from "@/src/components/icons/InstagramIcon";
import TelegramIcon from "@/src/components/icons/TelegramIcon";
import ThreadsIcon from "@/src/components/icons/ThreadsIcon";
import XIcon from "@/src/components/icons/XIcon";
import GithubIcon from "@/src/components/icons/GithubIcon";
import VerifiedIcon from "@/src/components/icons/VerifiedIcon";
import QrIcon from "@/src/components/icons/QrIcon";
import UserIcon from "@/src/components/icons/UserIcon";

export default function Profile() {
  const [showQr, setShowQr] = useState(false);
  const t = useTranslations("Profile");

  return (
    <div className="relative overflow-hidden rounded-[4px] border-[1px] border-[#DCDCDC] bg-[#EAEAEA] shadow-sm">
      <div className="h-[144px] w-[100%] overflow-hidden bg-[#101517]">
        <img
          src="/avatar.jpg"
          alt=""
          className="h-[100%] w-[100%] scale-[1.2] object-cover blur-[40px]"
        />
      </div>

      <div className="px-[24px] pb-[32px] sm:px-[40px]">
        <div className="relative -mt-[74px] h-[148px] w-[148px]">
          {showQr ? (
            <div className="flex h-[148px] w-[148px] items-center justify-center rounded-full border-[2px] border-[#101517] bg-[#FFFFFF] p-[22px]">
              <img
                src="/qr.png"
                alt="QR"
                className="h-[100%] w-[100%] object-contain"
              />
            </div>
          ) : (
            <div className="h-[148px] w-[148px] overflow-hidden rounded-full border-[3px] border-[#EAEAEA] bg-[#101517]">
              <img
                src="/avatar.jpg"
                alt="Profile"
                className="h-[100%] w-[100%] object-cover"
              />
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowQr(!showQr)}
            className="absolute top-[4px] right-[0px] flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-full border-[2px] border-[#FFFFFF] bg-[#101517] text-[#FFFFFF] hover:bg-[#333333]"
          >
            {showQr ? <UserIcon /> : <QrIcon />}
          </button>
        </div>

        <h1 className="mt-[16px] text-[34px] font-bold leading-[1.1] text-[#101517]">
          {t("name")}
        </h1>

        <div className="mt-[8px] flex items-center gap-[8px] text-[15px] text-[#555555]">
          <span>safarovvv.i8</span>
          <span>·</span>
          <span>{t("city")}</span>
        </div>

        <div className="mt-[16px] flex items-center gap-[14px]">
          <VerifiedIcon />
          <span className="text-[#777777]">—</span>
          <InstagramIcon />
          <TelegramIcon />
          <ThreadsIcon />
          <XIcon />
          <GithubIcon />
        </div>

        <div className="mt-[20px] rounded-[4px] border-[1px] border-[#D8D8D8] bg-[#F5F5F5] p-[16px]">
          <h2 className="text-[14px] font-bold text-[#101517]">
            {t("aboutTitle")}
          </h2>
          <p className="mt-[6px] text-[15px] leading-[1.6] text-[#333333]">
            {t("aboutText")}
          </p>
        </div>

        <div className="mt-[20px] flex gap-[12px]">
          <button
            type="button"
            onClick={() => setShowQr(!showQr)}
            className="h-[42px] cursor-pointer rounded-[4px] border-[1px] border-[#999999] px-[22px] text-[14px] font-semibold text-[#000000] hover:border-[#000000]"
          >
            {t("qrButton")}
          </button>
        </div>
      </div>
    </div>
  );
}
