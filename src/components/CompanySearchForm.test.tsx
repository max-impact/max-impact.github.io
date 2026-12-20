import { fireEvent, render, screen } from "@testing-library/react";
import { CompanySearchForm } from "./CompanySearchForm";

const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

const companies = [
  { slug: "adobe", name: "Adobe" },
  { slug: "johnson-and-johnson", name: "Johnson & Johnson" },
  { slug: "linkedin", name: "LinkedIn" },
];

function input() {
  return screen.getByRole("combobox", { name: "Company name" });
}

function type(text: string) {
  fireEvent.focus(input());
  fireEvent.change(input(), { target: { value: text } });
}

function search(text: string) {
  type(text);
  fireEvent.submit(input().closest("form")!);
}

describe("CompanySearchForm", () => {
  beforeEach(() => push.mockClear());

  it("goes to the company page when we have the company", () => {
    render(<CompanySearchForm companies={companies} />);
    search("Johnson & Johnson");
    expect(push).toHaveBeenCalledWith("/company/johnson-and-johnson/");
  });

  it("says so when we don't have the company", () => {
    render(<CompanySearchForm companies={companies} />);
    search("  Acme ");
    expect(push).not.toHaveBeenCalled();
    expect(
      screen.getByText("We don’t have Acme on our list yet"),
    ).toBeInTheDocument();
    expect(screen.getByText(/check with your HR team/i)).toBeInTheDocument();
  });

  it("clears the not-found message once the visitor types again", () => {
    render(<CompanySearchForm companies={companies} />);
    search("Acme");
    type("Ad");
    expect(screen.queryByText(/on our list yet/)).toBeNull();
  });

  it("does nothing for an empty search", () => {
    render(<CompanySearchForm companies={companies} />);
    search("   ");
    expect(push).not.toHaveBeenCalled();
    expect(screen.queryByText(/on our list yet/)).toBeNull();
  });

  it("suggests matching companies as the visitor types", () => {
    render(<CompanySearchForm companies={companies} />);
    type("john");
    expect(input()).toHaveAttribute("aria-expanded", "true");
    expect(screen.getAllByRole("option").map((o) => o.textContent)).toEqual([
      "Johnson & Johnson",
    ]);
  });

  it("goes to a suggestion when it is clicked", () => {
    render(<CompanySearchForm companies={companies} />);
    type("link");
    fireEvent.click(screen.getByRole("option", { name: "LinkedIn" }));
    expect(push).toHaveBeenCalledWith("/company/linkedin/");
  });

  it("picks a suggestion with the arrow keys and Enter", () => {
    render(<CompanySearchForm companies={companies} />);
    type("n"); // Johnson & Johnson, LinkedIn
    fireEvent.keyDown(input(), { key: "ArrowDown" });
    fireEvent.keyDown(input(), { key: "ArrowDown" });
    const active = screen.getByRole("option", { selected: true });
    expect(input()).toHaveAttribute("aria-activedescendant", active.id);
    fireEvent.keyDown(input(), { key: "Enter" });
    expect(push).toHaveBeenCalledWith(
      `/company/${companies.find((c) => c.name === active.textContent)!.slug}/`,
    );
  });

  it("closes the suggestions on Escape", () => {
    render(<CompanySearchForm companies={companies} />);
    type("adobe");
    fireEvent.keyDown(input(), { key: "Escape" });
    expect(input()).toHaveAttribute("aria-expanded", "false");
  });

  it("hands the company to onSelect instead of going to its page", () => {
    const onSelect = vi.fn();
    render(<CompanySearchForm companies={companies} onSelect={onSelect} />);
    search("adobe");
    expect(onSelect).toHaveBeenCalledWith({ slug: "adobe", name: "Adobe" });
    expect(push).not.toHaveBeenCalled();
    expect(input()).toHaveValue("Adobe");
  });

  it("calls onClear when the input is emptied, by the clear button or by deleting", () => {
    const onClear = vi.fn();
    render(<CompanySearchForm companies={companies} onClear={onClear} />);
    type("ad");
    expect(onClear).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(onClear).toHaveBeenCalledTimes(1);
    type("ad");
    type("");
    expect(onClear).toHaveBeenCalledTimes(2);
  });

  it("compact mode hides the button but keeps an accessible label", () => {
    render(<CompanySearchForm companies={[]} compact />);
    expect(input()).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /check my benefits/i })).toBeNull();
  });
});
