import { describe, expect, it } from "vitest";
import {
  pageLayoutBodyStoryProps,
  pageLayoutBodyStoryArgs,
  pageLayoutBodyStoryContent,
  pageLayoutBodyStoryTitles,
} from "../_mocks_/PageLayoutBody.mocks";

describe("PageLayoutBody mocks", () => {
  it("matches the mock data snapshot", () => {
    expect({
      pageLayoutBodyStoryArgs,
      pageLayoutBodyStoryContent,
      pageLayoutBodyStoryProps,
      pageLayoutBodyStoryTitles,
    }).toMatchSnapshot();
  });
});
