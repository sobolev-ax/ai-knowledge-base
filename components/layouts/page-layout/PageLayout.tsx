import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@molecules";
import { LayoutRoot } from "./PageLayout.styles";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

type PageLayoutProps = {
  children: ReactNode;
};

export function PageLayout({ children }: PageLayoutProps) {
  return (
    <LayoutRoot className={`${geistSans.variable} ${geistMono.variable}`}>
      <Header />
      {children}
    </LayoutRoot>
  );
}
