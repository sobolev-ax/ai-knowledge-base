import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { renderWithStyles } from "@tests";
import { ThemeProvider } from "@theme";
import { CardHello } from "../CardHello";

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

    expect(screen.getByRole("heading", { name: "Hello" })).not.toBeNull();
    expect(screen.getByRole("button", { name: "Ответить" })).not.toBeNull();
  });

  it("shows a greeting alert when the reply button is clicked", () => {
    const alert = vi.spyOn(window, "alert").mockImplementation(() => {});
    const { getByRole } = render(
      <ThemeProvider>
        <CardHello />
      </ThemeProvider>,
    );

    fireEvent.click(getByRole("button", { name: "Ответить" }));

    expect(alert).toHaveBeenCalledWith("И вам Hello");
    alert.mockRestore();
  });
});
