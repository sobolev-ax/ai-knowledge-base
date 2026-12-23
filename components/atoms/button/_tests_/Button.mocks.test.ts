import { describe, expect, it } from "vitest";
import {
  buttonLinkTestArgs,
  buttonLoadingTestArgs,
  buttonStoryArgs,
  buttonStoryExamples,
  buttonStoryTitle,
  buttonTestArgs,
  buttonTestVariants,
} from "../_mocks_/Button.mocks";

describe("Button mocks", () => {
  it("matches the mock data snapshot", () => {
    expect({
      buttonStoryArgs,
      buttonTestArgs,
      buttonLoadingTestArgs,
      buttonLinkTestArgs,
      buttonStoryExamples,
      buttonStoryTitle,
      buttonTestVariants,
    }).toMatchSnapshot();
  });
});
