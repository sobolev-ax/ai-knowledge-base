import { describe, expect, it } from "vitest";
import {
  pageLayoutStoryArgs,
  pageLayoutStoryTitle,
} from "../_mocks_/PageLayout.mocks";

describe("PageLayout mocks", () => {
  it("matches the mock data snapshot", () => {
    expect({ pageLayoutStoryArgs, pageLayoutStoryTitle }).toMatchSnapshot();
  });
});
