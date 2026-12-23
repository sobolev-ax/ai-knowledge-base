import { describe, expect, it } from "vitest";
import { logoStoryContent, logoTestContent } from "../_mocks_/Logo.mocks";

describe("Logo mocks", () => {
  it("matches the mock data snapshot", () => {
    expect({ logoStoryContent, logoTestContent }).toMatchSnapshot();
  });
});
