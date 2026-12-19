import { fireEvent, render, screen } from "@testing-library/react";
import { CompanySearchForm } from "./CompanySearchForm";

const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

function search(text: string) {
  fireEvent.change(screen.getByLabelText("Company name"), {
    target: { value: text },
  });
  fireEvent.submit(screen.getByRole("textbox").closest("form")!);
}

describe("CompanySearchForm", () => {
  beforeEach(() => push.mockClear());

  it("goes to the company page when we have the company", () => {
    render(<CompanySearchForm companySlugs={["linkedin", "johnson-and-johnson"]} />);
    search("Johnson & Johnson");
    expect(push).toHaveBeenCalledWith("/company/johnson-and-johnson/");
  });

  it("stays put for a company we don't have", () => {
    render(<CompanySearchForm companySlugs={["linkedin"]} />);
    search("Acme");
    expect(push).not.toHaveBeenCalled();
  });

  it("compact mode hides the button but keeps an accessible label", () => {
    render(<CompanySearchForm companySlugs={[]} compact />);
    expect(screen.getByLabelText("Company name")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /check my benefits/i })).toBeNull();
  });
});
