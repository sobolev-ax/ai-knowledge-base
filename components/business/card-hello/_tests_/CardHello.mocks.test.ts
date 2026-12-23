import { describe, expect, it } from "vitest";
import {
  cardHelloStoryContent,
  cardHelloTestContent,
} from "../_mocks_/CardHello.mocks";

describe("CardHello mocks", () => {
  it("matches the mock data snapshot", () => {
    expect({ cardHelloStoryContent, cardHelloTestContent }).toMatchSnapshot();
  });
});
