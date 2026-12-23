import { Page } from "@business";
import {
  buttonGalleryDesigns,
  buttonGalleryStoryContent,
} from "./_mocks_/ButtonGalleryPage.mocks";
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
          <span aria-hidden="true">←</span> {buttonGalleryStoryContent.backLink}
        </BackLink>
        <GalleryIntro>
          <GalleryEyebrow>{buttonGalleryStoryContent.eyebrow}</GalleryEyebrow>
          <GalleryTitle>{buttonGalleryStoryContent.title}</GalleryTitle>
          <GalleryDescription>
            {buttonGalleryStoryContent.description}
          </GalleryDescription>
        </GalleryIntro>

        <DesignsGrid aria-label={buttonGalleryStoryContent.designsLabel}>
          {buttonGalleryDesigns.map((design) => (
            <DesignCard key={design.name}>
              <DesignInfo>
                <DesignName>{design.name}</DesignName>
                <DesignDescription>{design.description}</DesignDescription>
              </DesignInfo>
              <DesignButton type="button" $variant={design.variant}>
                {buttonGalleryStoryContent.action}
              </DesignButton>
            </DesignCard>
          ))}
        </DesignsGrid>
      </GalleryContainer>
    </Page>
  );
}
