import Link from "next/link";
import { CardHello, Page } from "@molecules";

export function HomePage() {
  return (
    <Page variant="home">
      <CardHello />
      <Link
        href="/button"
        className="text-sm font-semibold text-[#66695f] underline decoration-[#e7e5dc] underline-offset-4 transition hover:text-[#20231f] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#20231f] dark:text-[#b2b9ae] dark:decoration-[#41483f] dark:hover:text-[#edf0e9] dark:focus-visible:outline-[#edf0e9]"
      >
        Перейти к дизайнам кнопок
      </Link>
    </Page>
  );
}
