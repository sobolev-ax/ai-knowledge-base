import { describe, expect, it } from "vitest";
import { headerStoryContent } from "../_mocks_/Header.mocks";

describe("Header mocks", () => {
  it("matches the mock data snapshot", () => {
    expect(headerStoryContent).toMatchSnapshot();
  });
});
