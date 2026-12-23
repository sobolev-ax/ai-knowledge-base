import { describe, expect, it } from "vitest";
import {
  iconStoryArgs,
  iconStoryExamples,
  iconStoryTitle,
} from "../_mocks_/Icon.mocks";

describe("Icon mocks", () => {
  it("matches the mock data snapshot", () => {
    expect({
      iconStoryArgs,
      iconStoryExamples,
      iconStoryTitle,
    }).toMatchSnapshot();
  });
});
