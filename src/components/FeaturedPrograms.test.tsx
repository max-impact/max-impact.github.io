import { render, screen, within } from "@testing-library/react";
import { getFeaturedPrograms } from "@/lib/programs";
import { FeaturedPrograms } from "./FeaturedPrograms";

describe("FeaturedPrograms", () => {
  const programs = getFeaturedPrograms();

  it("features WAKE Tech2Empower", () => {
    expect(programs.map((p) => p.slug)).toEqual(["wake"]);
  });

  it("shows a card per featured program with its promo photo, linking to its page", () => {
    render(<FeaturedPrograms />);
    const section = screen.getByRole("region", { name: "Featured program" });
    const links = within(section).getAllByRole("link");
    expect(links).toHaveLength(programs.length);
    programs.forEach((program, i) => {
      expect(links[i]).toHaveAttribute("href", `/programs/${program.slug}`);
      expect(
        within(links[i]).getByRole("heading", { level: 3, name: program.name }),
      ).toBeInTheDocument();
      expect(within(links[i]).getByRole("img", { name: program.photos[0].alt })).toBeInTheDocument();
      expect(links[i]).toHaveTextContent(program.category);
      expect(links[i]).toHaveTextContent("See what your employer could cover");
    });
  });

  it("opens the program for a company when given one", () => {
    render(<FeaturedPrograms company={{ slug: "intuit", name: "Intuit" }} />);
    const [link] = screen.getAllByRole("link");
    expect(link).toHaveAttribute("href", "/programs/wake?company=intuit");
    expect(link).toHaveTextContent("See what Intuit could cover");
  });

  it("describes the section, with a default description", () => {
    const { unmount } = render(<FeaturedPrograms />);
    expect(screen.getByRole("region")).toHaveTextContent(
      "How to make the most of your company benefits",
    );
    unmount();
    render(<FeaturedPrograms title="Ideas" description="Some ideas." />);
    const region = screen.getByRole("region", { name: "Ideas" });
    expect(region).toHaveTextContent("Some ideas.");
    expect(region).not.toHaveTextContent("company benefits");
  });
});
