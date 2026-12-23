import { describe, expect, it } from "vitest";
import {
  cardArticleStoryArgs,
  cardArticleStoryContent,
} from "../_mocks_/CardArticle.mocks";

describe("CardArticle mocks", () => {
  it("matches the mock data snapshot", () => {
    expect({ cardArticleStoryArgs, cardArticleStoryContent }).toMatchSnapshot();
  });
});
