import { describe, expect, it } from "vitest";
import {
  linkStoryArgs,
  linkStoryExamples,
  linkStoryTitle,
} from "../_mocks_/Link.mocks";

describe("Link mocks", () => {
  it("matches the mock data snapshot", () => {
    expect({
      linkStoryArgs,
      linkStoryExamples,
      linkStoryTitle,
    }).toMatchSnapshot();
  });
});
