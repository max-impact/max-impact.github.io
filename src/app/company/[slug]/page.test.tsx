import { render, screen, within } from "@testing-library/react";
import { getCompanies } from "@/lib/companies";
import CompanyPage, { generateStaticParams } from "./page";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND");
  },
}));

const params = (slug: string) => ({ params: Promise.resolve({ slug }) });

describe("CompanyPage", () => {
  it("builds a page for every company", () => {
    expect(generateStaticParams()).toHaveLength(getCompanies().length);
  });

  it("shows the company name and its three benefits, with no site title", async () => {
    const [company] = getCompanies();
    render(await CompanyPage(params(company.slug)));
    expect(
      screen.getByRole("heading", { level: 1, name: company.name }),
    ).toBeInTheDocument();
    expect(screen.queryByText("your impact")).toBeNull();
    for (const name of ["Donation matching", "Volunteer matching", "Volunteer time off"]) {
      expect(screen.getByRole("heading", { level: 2, name })).toBeInTheDocument();
    }
  });

  it("shows a verified badge for verified companies and a not-yet-verified one otherwise", async () => {
    const companies = getCompanies();
    const verified = companies.find((c) => c.verified === "company")!;
    const unverified = companies.find((c) => !c.verified)!;

    const { unmount } = render(await CompanyPage(params(verified.slug)));
    expect(screen.getByRole("img", { name: "Verified by company sources" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 1, name: verified.name }),
    ).toBeInTheDocument();
    unmount();

    render(await CompanyPage(params(unverified.slug)));
    expect(screen.getByRole("img", { name: "Not yet verified" })).toBeInTheDocument();
  });

  it("puts the company search above the company card, not inside it", async () => {
    const [company] = getCompanies();
    render(await CompanyPage(params(company.slug)));
    const search = screen.getByRole("search");
    const heading = screen.getByRole("heading", { level: 1, name: company.name });
    expect(search.contains(heading)).toBe(false);
    expect(heading.closest("main")?.firstElementChild?.contains(search)).toBe(true);
    expect(
      search.compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it("prefills the search with the company name", async () => {
    const [company] = getCompanies();
    render(await CompanyPage(params(company.slug)));
    expect(screen.getByRole("combobox", { name: "Company name" })).toHaveValue(company.name);
  });

  it("is a 404 for an unknown slug", async () => {
    await expect(CompanyPage(params("not-a-company"))).rejects.toThrow("NEXT_NOT_FOUND");
  });

  it("features a program below the company card, opened for this company", async () => {
    const [company] = getCompanies();
    render(await CompanyPage(params(company.slug)));
    const heading = screen.getByRole("heading", { level: 1, name: company.name });
    const featured = screen.getByRole("region", { name: "Featured programs" });
    expect(heading.closest("section")?.contains(featured)).toBe(false);
    expect(featured).toHaveTextContent("Make the most of your company benefits");
    expect(
      heading.compareDocumentPosition(featured) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(within(featured).getByRole("link")).toHaveAttribute(
      "href",
      `/programs/wake?company=${company.slug}`,
    );
  });
});
