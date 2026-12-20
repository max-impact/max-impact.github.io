import { render, screen } from "@testing-library/react";
import { getPrograms } from "@/lib/programs";
import ProgramsPage from "./page";

describe("ProgramsPage", () => {
  it("leads with the Programs heading, no site title, and links to each program", () => {
    render(<ProgramsPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Programs" })).toBeInTheDocument();
    expect(screen.queryByText("your impact")).toBeNull();
    for (const program of getPrograms()) {
      expect(screen.getByRole("link", { name: new RegExp(program.name) })).toHaveAttribute(
        "href",
        `/programs/${program.slug}`,
      );
      expect(screen.getByRole("img", { name: program.photos[0].alt })).toBeInTheDocument();
      expect(screen.getByText(program.category)).toBeInTheDocument();
    }
  });
});
