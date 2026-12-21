import { render, screen } from "@testing-library/react";
import { HeartKey } from "./HeartKey";

describe("HeartKey", () => {
  it("names each heart, best first", () => {
    render(<HeartKey />);
    const items = screen.getAllByRole("listitem").map((item) => item.textContent);
    expect(items).toEqual(["Best", "Great", "Good", "Offered, but details unknown"]);
  });
});
