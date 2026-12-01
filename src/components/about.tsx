import Profile from "@/src/components/profile";
import Sayto from "@/src/components/sayto";
import Verify from "@/src/components/verify";
import Intires from "@/src/components/intires";
import SelectLanguage from "@/src/components/SelectLanguage";

export default function About() {
  return (
    <main className="min-h-[100vh] w-[100%] bg-[#F0F0F0] px-[16px] py-[40px]">
      <div className="m-auto flex w-[100%] max-w-[720px] flex-col gap-[20px]">
        <div className="flex justify-end">
          <SelectLanguage />
        </div>
        <Profile />
        <Sayto />
        <Verify />
        <Intires />
      </div>
    </main>
  );
}
