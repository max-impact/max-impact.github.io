import { render, screen } from "@testing-library/react";
import Home from "./page";

describe("Home", () => {
  it("shows the headline and description", () => {
    render(<Home />);
    expect(
      screen.getByRole("heading", { level: 1, name: /max your impact/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/matches donations, matches volunteer hours/i),
    ).toBeInTheDocument();
  });
});
