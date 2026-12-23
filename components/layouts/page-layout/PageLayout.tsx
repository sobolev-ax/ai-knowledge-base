import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@molecules";
import { LayoutRoot } from "./PageLayout.styles";
import type { PageLayoutProps } from "./types";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export function PageLayout({ children, showHeader = true }: PageLayoutProps) {
  return (
    <LayoutRoot className={`${geistSans.variable} ${geistMono.variable}`}>
      {showHeader && <Header />}
      {children}
    </LayoutRoot>
  );
}
