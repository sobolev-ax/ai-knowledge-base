import { describe, expect, it } from "vitest";
import {
  switchThemeStoryTitle,
  switchThemeTestData,
} from "../_mocks_/SwitchTheme.mocks";

describe("SwitchTheme mocks", () => {
  it("matches the mock data snapshot", () => {
    expect({ switchThemeStoryTitle, switchThemeTestData }).toMatchSnapshot();
  });
});
