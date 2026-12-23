import { describe, expect, it } from "vitest";
import {
  buttonGalleryDesigns,
  buttonGalleryStoryContent,
} from "../_mocks_/ButtonGalleryPage.mocks";

describe("ButtonGalleryPage mocks", () => {
  it("matches the mock data snapshot", () => {
    expect({
      buttonGalleryDesigns,
      buttonGalleryStoryContent,
    }).toMatchSnapshot();
  });
});
