import { getProgram } from ".";
import { formatDollars, parseDollars } from "../dollars";
import { estimateProgram, parseRatio, type MatchBenefits } from "./estimate";

const wake = getProgram("wake")!;

const benefits = (overrides: Partial<MatchBenefits> = {}): MatchBenefits => ({
  donationMatch: { status: "none" },
  volunteerMatch: { status: "none" },
  volunteerTimeOff: { status: "none" },
  ...overrides,
});

describe("parseDollars", () => {
  it("reads dollar amounts with or without commas and cents", () => {
    expect(parseDollars("$10,000")).toBe(10000);
    expect(parseDollars("$2.50")).toBe(2.5);
    expect(parseDollars("$15,500.00")).toBe(15500);
  });

  it("ignores anything else", () => {
    expect(parseDollars(undefined)).toBeUndefined();
    expect(parseDollars("up to $500")).toBeUndefined();
  });
});

describe("formatDollars", () => {
  it("writes whole dollars with commas", () => {
    expect(formatDollars(3450)).toBe("$3,450");
    expect(formatDollars(99.6)).toBe("$100");
  });
});

describe("parseRatio", () => {
  it("reads employer dollars per employee dollar", () => {
    expect(parseRatio("1:1")).toBe(1);
    expect(parseRatio("2:1")).toBe(2);
    expect(parseRatio("1:2")).toBe(0.5);
    expect(parseRatio("generous")).toBeUndefined();
  });
});

describe("estimateProgram", () => {
  it("leaves the whole cost to the employee without a company", () => {
    const estimate = estimateProgram(wake);
    expect(estimate.employeePays).toBe(5900);
    expect(estimate.employerPays).toBe(0);
    expect(estimate.ptoDays).toBe(5);
  });

  it("splits the matchable $4,400 evenly at 1:1, leaving lodging to the employee", () => {
    const match = benefits({ donationMatch: { status: "program", ratio: "1:1" } });
    const estimate = estimateProgram(wake, match);
    expect(estimate.donationMatch.amount).toBe(2200);
    expect(estimate.employeeDonation).toBe(2200);
    // $1,500 lodging + the employee's $2,200 donation.
    expect(estimate.employeePays).toBe(3700);
  });

  it("gives the employer two thirds of the matchable part at 2:1", () => {
    const match = benefits({ donationMatch: { status: "program", ratio: "2:1" } });
    const estimate = estimateProgram(wake, match);
    expect(estimate.donationMatch.amount).toBe(2933);
    expect(estimate.employeeDonation).toBe(1467);
    expect(estimate.employeePays).toBe(1500 + 1467);
  });

  it("caps the donation match at the annual max", () => {
    const estimate = estimateProgram(
      wake,
      benefits({ donationMatch: { status: "program", ratio: "2:1", annualMax: "$1,000" } }),
    );
    expect(estimate.donationMatch.amount).toBe(1000);
    // The employee donates the rest of the $4,400.
    expect(estimate.employeeDonation).toBe(3400);
  });

  it("assumes 1:1 when a donation match states no ratio", () => {
    const { donationMatch } = estimateProgram(
      wake,
      benefits({ donationMatch: { status: "program" } }),
    );
    expect(donationMatch.amount).toBe(2200);
    expect(donationMatch.assumption).toBe("Assumes a 1:1 match");
  });

  it("pays the volunteer match per hour, up to its annual max", () => {
    const perHour = (grantPerHour: string, annualMax?: string) =>
      estimateProgram(
        wake,
        benefits({ volunteerMatch: { status: "program", grantPerHour, annualMax } }),
      ).volunteerMatch.amount;
    expect(perHour("$10.00")).toBe(400);
    expect(perHour("$25.00", "$500.00")).toBe(500);
  });

  it("counts nothing for a volunteer match with no stated rate", () => {
    const { volunteerMatch } = estimateProgram(
      wake,
      benefits({ volunteerMatch: { status: "program" } }),
    );
    expect(volunteerMatch).toEqual({ status: "program", amount: 0 });
  });

  it("puts the volunteer grant toward the donation first, then matches the rest", () => {
    const estimate = estimateProgram(
      wake,
      benefits({
        donationMatch: { status: "program", ratio: "1:1" },
        volunteerMatch: { status: "program", grantPerHour: "$25.00" },
      }),
    );
    // $1,000 grant, then $3,400 split evenly.
    expect(estimate.volunteerMatch.amount).toBe(1000);
    expect(estimate.donationMatch.amount).toBe(1700);
    expect(estimate.employeeDonation).toBe(1700);
    expect(estimate.employerPays).toBe(2700);
    expect(estimate.employeePays).toBe(3200);
  });

  it("never has the employer cover more than the matchable part", () => {
    const estimate = estimateProgram(
      wake,
      benefits({
        donationMatch: { status: "program", ratio: "2:1" },
        volunteerMatch: { status: "program", grantPerHour: "$200.00" },
      }),
    );
    expect(estimate.employerPays).toBe(4400);
    expect(estimate.employeePays).toBe(1500);
  });

  it("takes VTO days off the PTO the program needs, down to none", () => {
    const pto = (paidTime: string) =>
      estimateProgram(
        wake,
        benefits({ volunteerTimeOff: { status: "program", paidTime } }),
      ).ptoDays;
    expect(pto("2")).toBe(3);
    expect(pto("2.5")).toBe(2.5);
    expect(pto("10")).toBe(0);
  });
});
