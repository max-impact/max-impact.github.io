import { fireEvent, render, screen } from "@testing-library/react";
import type { Company } from "@/lib/companies";
import { CompanyNotes } from "./CompanyNotes";

const company = (overrides: Partial<Company> = {}): Company => ({
  slug: "acme",
  name: "Acme",
  donationMatch: { status: "program" },
  volunteerMatch: { status: "program" },
  volunteerTimeOff: { status: "program" },
  ...overrides,
});

describe("CompanyNotes", () => {
  it("collapses every benefit's notes, in benefit order, under one toggle", () => {
    const { container } = render(
      <CompanyNotes
        company={company({
          donationMatch: { status: "program", notes: "Donation note\nsecond line" },
          volunteerMatch: { status: "program", notes: "Volunteer note" },
          volunteerTimeOff: { status: "program", notes: "VTO note" },
        })}
      />,
    );
    const disclosure = container.querySelector("details");
    expect(container.querySelectorAll("details")).toHaveLength(1);
    expect(disclosure).not.toHaveAttribute("open");
    fireEvent.click(screen.getByText("Full details"));
    expect(disclosure).toHaveAttribute("open");
    const paragraphs = [...container.querySelectorAll("p.whitespace-pre-line")];
    expect(paragraphs.map((p) => p.textContent)).toEqual([
      "Donation note\nsecond line",
      "Volunteer note",
      "VTO note",
    ]);
  });

  it("skips benefits without notes", () => {
    const { container } = render(
      <CompanyNotes company={company({ volunteerMatch: { status: "program", notes: "Only note" } })} />,
    );
    expect(container.querySelectorAll("p.whitespace-pre-line")).toHaveLength(1);
  });

  it("ends with a link to the source, opening in a new tab", () => {
    render(
      <CompanyNotes
        company={company({
          donationMatch: { status: "program", notes: "Donation note" },
          sources: ["https://example.com/giving"],
        })}
      />,
    );
    const link = screen.getByRole("link", { name: "Source" });
    expect(link).toHaveAttribute("href", "https://example.com/giving");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(screen.getByText("Donation note").compareDocumentPosition(link)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
  });

  it("numbers the links when there are several sources", () => {
    render(<CompanyNotes company={company({ sources: ["https://a.example.com", "https://b.example.com"] })} />);
    expect(screen.getByRole("link", { name: "Source 1" })).toHaveAttribute("href", "https://a.example.com");
    expect(screen.getByRole("link", { name: "Source 2" })).toHaveAttribute("href", "https://b.example.com");
  });

  it("renders nothing without notes or sources", () => {
    const { container } = render(<CompanyNotes company={company()} />);
    expect(container).toBeEmptyDOMElement();
  });
});
