import { render, screen } from "@testing-library/react";
import { Tooltip } from "./Tooltip";

describe("Tooltip", () => {
  it("renders its children and a hover note hidden from screen readers", () => {
    render(
      <Tooltip text="More info">
        <button type="button">Trigger</button>
      </Tooltip>,
    );
    expect(screen.getByRole("button", { name: "Trigger" })).toBeInTheDocument();
    expect(screen.getByText("More info")).toHaveAttribute("aria-hidden");
  });
});
