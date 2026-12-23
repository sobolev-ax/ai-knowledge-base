import { Page } from "@molecules";
import { designs } from "./constants";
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
