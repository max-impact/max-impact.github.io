import { daysText } from "./format";

describe("daysText", () => {
  it.each([
    ["12", "12 days"],
    ["2.5", "2.5 days"],
    ["1", "1 day"],
    ["15 hours (minimum)", "15 hours (minimum)"],
  ])("%j reads %j", (paidTime, text) => {
    expect(daysText(paidTime)).toBe(text);
  });
});
