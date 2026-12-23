import { CardHello, Page } from "@molecules";
import { HomeLink } from "./HomePage.styles";

export function HomePage() {
  return (
    <Page variant="home">
      <CardHello />
      <HomeLink href="/button">Перейти к дизайнам кнопок</HomeLink>
    </Page>
  );
}
