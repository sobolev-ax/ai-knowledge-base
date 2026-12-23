import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { renderWithStyles } from "@tests";
import { ThemeProvider } from "@theme";
import { CardHello } from "../CardHello";
import { cardHelloTestContent } from "../_mocks_/CardHello.mocks";

afterEach(cleanup);

describe("CardHello", () => {
  it("matches its markup and styles snapshot", () => {
    expect(renderWithStyles(<CardHello />)).toMatchSnapshot();
  });

  it("renders a greeting and a reply button", () => {
    render(
      <ThemeProvider>
        <CardHello />
      </ThemeProvider>,
    );

    expect(
      screen.getByRole("heading", { name: cardHelloTestContent.heading }),
    ).not.toBeNull();
    expect(
      screen.getByRole("button", { name: cardHelloTestContent.replyButton }),
    ).not.toBeNull();
  });

  it("shows a greeting alert when the reply button is clicked", () => {
    const alert = vi.spyOn(window, "alert").mockImplementation(() => {});
    const { getByRole } = render(
      <ThemeProvider>
        <CardHello />
      </ThemeProvider>,
    );

    fireEvent.click(
      getByRole("button", { name: cardHelloTestContent.replyButton }),
    );

    expect(alert).toHaveBeenCalledWith(cardHelloTestContent.replyAlert);
    alert.mockRestore();
  });
});
