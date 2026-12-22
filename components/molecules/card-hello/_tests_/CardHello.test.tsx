import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderWithStyles } from "../../../../tests/utils/renderWithStyles";
import { CardHello } from "../CardHello";

describe("CardHello", () => {
  it("matches its markup and styles snapshot", () => {
    expect(renderWithStyles(<CardHello />)).toMatchSnapshot();
  });

  it("renders its message and a button linking to the button gallery", () => {
    render(<CardHello />);

    expect(
      screen.getByRole("heading", {
        name: "Подберите стиль кнопки для своего проекта.",
      }),
    ).not.toBeNull();
    const button = screen.getByRole("button", {
      name: "Посмотреть все дизайны",
    });
    expect(button.getAttribute("type")).toBe("submit");
    expect(button.closest("form")?.getAttribute("action")).toBe("/button");
  });
});
