import { render, screen } from "@testing-library/react";
import AboutPage from "./page";

describe("AboutPage", () => {
  it("leads with the question heading, no site title, and signs the note with a link to Tarin's LinkedIn", () => {
    render(<AboutPage />);
    expect(screen.getByRole("heading", { level: 1, name: /So why do so few use company matching\?/ })).toBeInTheDocument();
    expect(screen.queryByText("your impact")).toBeNull();
    expect(screen.getByRole("link", { name: "Tarin" })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/tarinrickett/",
    );
  });
});
