import Link from "next/link";
import { CardHello } from "@molecules";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-8 bg-[#f7f6f2] px-6 py-20 text-[#20231f] dark:bg-[#151815] dark:text-[#edf0e9]">
      <CardHello />
      <Link
        href="/button"
        className="text-sm font-semibold text-[#66695f] underline decoration-[#e7e5dc] underline-offset-4 transition hover:text-[#20231f] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#20231f] dark:text-[#b2b9ae] dark:decoration-[#41483f] dark:hover:text-[#edf0e9] dark:focus-visible:outline-[#edf0e9]"
      >
        Перейти к дизайнам кнопок
      </Link>
    </main>
  );
}
