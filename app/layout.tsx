import type { Metadata } from "next";
import { PageLayout } from "@layouts";
import { ThemeProvider } from "@theme";
import StyledComponentsRegistry from "./StyledComponentsRegistry";
import "@/components/_libs_/theme/globals.css";

export const metadata: Metadata = {
  title: "Коллекция дизайнов кнопок",
  description: "Подборка вариантов оформления кнопок для интерфейса.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru">
      <body>
        <StyledComponentsRegistry>
          <ThemeProvider>
            <PageLayout>{children}</PageLayout>
          </ThemeProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
