import { describe, expect, it } from "vitest";
import {
  textStoryArgs,
  textStoryExamples,
  textStoryTitle,
} from "../_mocks_/Text.mocks";

describe("Text mocks", () => {
  it("matches the mock data snapshot", () => {
    expect({
      textStoryArgs,
      textStoryExamples,
      textStoryTitle,
    }).toMatchSnapshot();
  });
});
