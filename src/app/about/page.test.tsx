import { render, screen } from "@testing-library/react";
import AboutPage from "./page";

describe("AboutPage", () => {
  it("signs the note with a link to Tarin's LinkedIn", () => {
    render(<AboutPage />);
    expect(screen.getByRole("heading", { level: 1, name: "About" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Tarin" })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/tarinrickett/",
    );
  });
});
