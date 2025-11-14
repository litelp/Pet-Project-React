import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import App from "../App";

test("Renders Header, Main, Footer without error", () => {
    render(<App />);
    expect(screen.getByAltText(/logo/i)).toBeInTheDocument();
    expect(screen.getByText(/GitHub/i)).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
  });

  test("Throws error when hasError is true", () => {
    const app = new App({} as never);
    app.state.hasError = true;

    expect(() => app.render()).toThrow("Simulate error");
  });