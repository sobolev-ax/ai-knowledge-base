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
  showHeader?: boolean;
};

export function PageLayout({ children, showHeader = true }: PageLayoutProps) {
  return (
    <LayoutRoot className={`${geistSans.variable} ${geistMono.variable}`}>
      {showHeader && <Header />}
      {children}
    </LayoutRoot>
  );
}
