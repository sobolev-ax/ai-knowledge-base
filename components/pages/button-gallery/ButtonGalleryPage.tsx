import { Page } from "@molecules";
import {
  BackLink,
  DesignButton,
  DesignCard,
  DesignDescription,
  DesignInfo,
  DesignName,
  DesignsGrid,
  GalleryContainer,
  GalleryDescription,
  GalleryEyebrow,
  GalleryTitle,
  GalleryIntro,
} from "./ButtonGalleryPage.styles";

const designs = [
  {
    name: "01 — Основная",
    description: "Насыщенная заливка для главного действия.",
    variant: "primary",
  },
  {
    name: "02 — Контурная",
    description: "Спокойный вариант для вторичных действий.",
    variant: "outline",
  },
  {
    name: "03 — Мягкая",
    description: "Нежный цветовой акцент без лишнего контраста.",
    variant: "soft",
  },
  {
    name: "04 — Тёмная",
    description: "Компактная графичная кнопка с чётким контрастом.",
    variant: "dark",
  },
  {
    name: "05 — Текстовая",
    description: "Лёгкое оформление для менее приоритетного действия.",
    variant: "text",
  },
  {
    name: "06 — Акцентная",
    description: "Тёплый заметный вариант для особого предложения.",
    variant: "accent",
  },
] as const;

export function ButtonGalleryPage() {
  return (
    <Page>
      <GalleryContainer>
        <BackLink href="/">
          <span aria-hidden="true">←</span> На главную
        </BackLink>
        <GalleryIntro>
          <GalleryEyebrow>Коллекция компонентов</GalleryEyebrow>
          <GalleryTitle>Дизайны кнопок</GalleryTitle>
          <GalleryDescription>
            Шесть визуальных направлений для одного и того же действия. Наведите
            курсор или перейдите к кнопке с клавиатуры, чтобы увидеть
            интерактивное состояние.
          </GalleryDescription>
        </GalleryIntro>

        <DesignsGrid aria-label="Варианты дизайна кнопки">
          {designs.map((design) => (
            <DesignCard key={design.name}>
              <DesignInfo>
                <DesignName>{design.name}</DesignName>
                <DesignDescription>{design.description}</DesignDescription>
              </DesignInfo>
              <DesignButton type="button" $variant={design.variant}>
                Попробовать
              </DesignButton>
            </DesignCard>
          ))}
        </DesignsGrid>
      </GalleryContainer>
    </Page>
  );
}
