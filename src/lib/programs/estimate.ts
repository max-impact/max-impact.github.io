import type { BenefitStatus, Company } from "../companies/schema";
import { parseDollars } from "../dollars";
import type { Program } from "./types";

/** The benefit fields an estimate reads; notes and sources aren't needed. */
export type MatchBenefits = {
  donationMatch: Pick<Company["donationMatch"], "status" | "ratio" | "annualMax">;
  volunteerMatch: Pick<Company["volunteerMatch"], "status" | "grantPerHour" | "annualMax">;
  volunteerTimeOff: Pick<Company["volunteerTimeOff"], "status" | "paidTime">;
};

/** What one benefit gives toward a program. */
export type BenefitEstimate = {
  status: BenefitStatus;
  /** Dollars for the matches, days for VTO. 0 when it gives nothing we can count. */
  amount: number;
  /** Set when the amount rests on a guess, e.g. a ratio the company doesn't state. */
  assumption?: string;
};

export type ProgramEstimate = {
  donationMatch: BenefitEstimate;
  volunteerMatch: BenefitEstimate;
  volunteerTimeOff: BenefitEstimate;
  /** Dollars the employer covers, never more than the matchable donation. */
  employerPays: number;
  /** Dollars left for the employee. */
  employeePays: number;
  /** The part of what the employee pays that's a donation, which the match matches. */
  employeeDonation: number;
  /** Work days the program takes. */
  workDays: number;
  /** Work days the employee takes from their own PTO, after VTO. */
  ptoDays: number;
};

const HOURS_PER_WORK_DAY = 8;

/** "2:1" -> 2, i.e. the employer gives $2 for every $1. */
export function parseRatio(text?: string): number | undefined {
  const match = text?.match(/^(\d+(?:\.\d+)?):(\d+(?:\.\d+)?)$/);
  return match ? Number(match[1]) / Number(match[2]) : undefined;
}

/** "2.5" -> 2.5 days. Undefined for anything that isn't a bare number. */
function parseDays(text?: string): number | undefined {
  return text && /^\d+(\.\d+)?$/.test(text) ? Number(text) : undefined;
}

function capped(amount: number, cap?: string): number {
  const max = parseDollars(cap);
  return Math.round(max === undefined ? amount : Math.min(amount, max));
}

/**
 * The employer's share of a donation that it matches. The employee gives $1
 * for each $ratio from the employer, so of `donation` the employer gives
 * ratio / (1 + ratio): half at 1:1, two thirds at 2:1. Up to its annual max.
 */
function donationMatch(
  { status, ratio, annualMax }: MatchBenefits["donationMatch"],
  donation: number,
): BenefitEstimate {
  if (status !== "program") return { status, amount: 0 };
  const parsed = parseRatio(ratio);
  const r = parsed ?? 1;
  return {
    status,
    amount: capped((donation * r) / (1 + r), annualMax),
    assumption: parsed === undefined ? "Assumes a 1:1 match" : undefined,
  };
}

function volunteerMatch(
  { status, grantPerHour, annualMax }: MatchBenefits["volunteerMatch"],
  hours: number,
): BenefitEstimate {
  const rate = parseDollars(grantPerHour);
  if (status !== "program" || rate === undefined) return { status, amount: 0 };
  return { status, amount: capped(hours * rate, annualMax) };
}

function volunteerTimeOff(
  { status, paidTime }: MatchBenefits["volunteerTimeOff"],
  workDays: number,
): BenefitEstimate {
  const days = parseDays(paidTime);
  if (status !== "program" || days === undefined) return { status, amount: 0 };
  return { status, amount: Math.min(days, workDays) };
}

/**
 * How much of a program an employer would cover. Only the part of the fee
 * the organizer counts as a donation can be matched; the rest (e.g. lodging)
 * is the employee's. Of the donation, the volunteer match's grant goes first,
 * and the employee and the donation match split what's left by the match
 * ratio. VTO covers work days that would otherwise come out of PTO. Without a
 * company, the employee pays it all.
 */
export function estimateProgram(
  program: Program,
  benefits?: MatchBenefits,
): ProgramEstimate {
  const workDays = program.volunteerHours / HOURS_PER_WORK_DAY;
  const none: BenefitEstimate = { status: "unknown", amount: 0 };
  const grant = benefits
    ? volunteerMatch(benefits.volunteerMatch, program.volunteerHours)
    : none;
  const volunteer = { ...grant, amount: Math.min(grant.amount, program.matchableDonation) };
  const toMatch = program.matchableDonation - volunteer.amount;
  const donation = benefits ? donationMatch(benefits.donationMatch, toMatch) : none;
  const vto = benefits ? volunteerTimeOff(benefits.volunteerTimeOff, workDays) : none;
  const employerPays = volunteer.amount + donation.amount;

  return {
    donationMatch: donation,
    volunteerMatch: volunteer,
    volunteerTimeOff: vto,
    employerPays,
    employeePays: program.baseCost - employerPays,
    employeeDonation: toMatch - donation.amount,
    workDays,
    ptoDays: workDays - vto.amount,
  };
}
