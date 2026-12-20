import { fireEvent, render, screen } from "@testing-library/react";
import { getCompanies } from "@/lib/companies";
import { parseDollars } from "@/lib/dollars";
import ProgramPage, { generateStaticParams } from "./page";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND");
  },
}));

const params = (slug: string) => ({ params: Promise.resolve({ slug }) });

function pickCompany(name: string) {
  const input = screen.getByRole("combobox", { name: "Company name" });
  fireEvent.focus(input);
  fireEvent.change(input, { target: { value: name } });
  fireEvent.submit(input.closest("form")!);
}

describe("ProgramPage", () => {
  it("builds the WAKE page", () => {
    expect(generateStaticParams()).toContainEqual({ slug: "wake" });
  });

  it("shows the full cost before an employer is picked", async () => {
    render(await ProgramPage(params("wake")));
    expect(
      screen.getByRole("heading", { level: 1, name: "WAKE Tech2Empower" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Program cost")).toBeInTheDocument();
    expect(screen.getByText("$5,900", { selector: "span" })).toBeInTheDocument();
  });

  it("drops the cost to the employee's share, greying out what doesn't apply", async () => {
    // A 1:1 donation match big enough for its half of WAKE's $4,400, and nothing else.
    const company = getCompanies().find(
      ({ donationMatch, volunteerMatch, volunteerTimeOff }) =>
        donationMatch.ratio === "1:1" &&
        (parseDollars(donationMatch.annualMax) ?? Infinity) >= 2200 &&
        volunteerMatch.status !== "program" &&
        !volunteerTimeOff.paidTime,
    )!;
    render(await ProgramPage(params("wake")));
    pickCompany(company.name);
    expect(screen.getByText("Your cost")).toBeInTheDocument();
    // $1,500 lodging + a $2,200 donation, matched by $2,200.
    expect(screen.getByText("$3,700", { selector: "span" })).toBeInTheDocument();
    expect(
      screen.getByText("donation match on your $2,200 donation"),
    ).toBeInTheDocument();
    expect(screen.getByText("You’d use 5 days of PTO.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "company page" })).toHaveAttribute(
      "href",
      `/company/${company.slug}`,
    );
  });

  it("puts the program before the employer search, with no brand title", async () => {
    render(await ProgramPage(params("wake")));
    const [title, search] = screen.getAllByRole("heading");
    expect(title).toHaveTextContent("WAKE Tech2Empower");
    expect(search).toHaveTextContent("Show benefits for");
    expect(screen.queryByText("your impact")).toBeNull();
  });

  describe("with ?company= in the link", () => {
    afterEach(() => window.history.replaceState(null, "", "/"));

    it("picks that employer and fills in the search box", async () => {
      window.history.replaceState(null, "", "/programs/wake/?company=intuit");
      render(await ProgramPage(params("wake")));
      expect(await screen.findByText("Your cost")).toBeInTheDocument();
      expect(screen.getByRole("combobox", { name: "Company name" })).toHaveValue("Intuit");
    });

    it("is updated when another company is picked, keeping other params", async () => {
      window.history.replaceState(null, "", "/programs/wake/?company=intuit&ref=email");
      render(await ProgramPage(params("wake")));
      await screen.findByText("Your cost");
      pickCompany("Adobe");
      expect(window.location.pathname).toBe("/programs/wake/");
      expect(new URLSearchParams(window.location.search).get("company")).toBe("adobe");
      expect(new URLSearchParams(window.location.search).get("ref")).toBe("email");
    });

    it("is dropped, and the full cost shown, when the search box is cleared", async () => {
      window.history.replaceState(null, "", "/programs/wake/?company=intuit&ref=email");
      render(await ProgramPage(params("wake")));
      await screen.findByText("Your cost");
      fireEvent.click(screen.getByRole("button", { name: "Clear" }));
      expect(screen.getByText("Program cost")).toBeInTheDocument();
      expect(window.location.pathname + window.location.search).toBe(
        "/programs/wake/?ref=email",
      );
    });

    it("ignores a company we don't have", async () => {
      window.history.replaceState(null, "", "/programs/wake/?company=acme");
      render(await ProgramPage(params("wake")));
      expect(screen.getByText("Program cost")).toBeInTheDocument();
      expect(screen.getByRole("combobox", { name: "Company name" })).toHaveValue("");
    });
  });

  it("pitches the program and links to the organizer's details", async () => {
    render(await ProgramPage(params("wake")));
    expect(
      screen.getByRole("heading", { level: 2, name: "Give a week. Leave a lasting mark." }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "See the schedule and details on WAKE’s site" }),
    ).toHaveAttribute("href", "https://www.wakeinternational.org/volunteers-international-programs");
  });

  it("links to the application", async () => {
    render(await ProgramPage(params("wake")));
    expect(screen.getByRole("link", { name: "Apply now" })).toHaveAttribute(
      "href",
      "https://survey.alchemer.com/s3/8751558/2027tarin",
    );
  });

  it("404s for an unknown program", async () => {
    await expect(ProgramPage(params("nope"))).rejects.toThrow("NEXT_NOT_FOUND");
  });
});
