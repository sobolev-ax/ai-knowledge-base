import { describe, expect, it } from "vitest";
import {
  toggleStoryArgs,
  toggleStoryExamples,
  toggleStoryTitle,
  toggleTestArgs,
} from "../_mocks_/Toggle.mocks";

describe("Toggle mocks", () => {
  it("matches the mock data snapshot", () => {
    expect({
      toggleStoryArgs,
      toggleStoryExamples,
      toggleStoryTitle,
      toggleTestArgs,
    }).toMatchSnapshot();
  });
});
