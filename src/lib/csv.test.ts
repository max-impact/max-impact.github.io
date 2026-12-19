import { parseCsv } from "./csv";

describe("parseCsv", () => {
  it("splits rows and cells", () => {
    expect(parseCsv("a,b\nc,d\n")).toEqual([
      ["a", "b"],
      ["c", "d"],
    ]);
  });

  it("handles quoted commas, escaped quotes, line breaks and CRLF", () => {
    expect(parseCsv('"1,000","say ""hi""","two\nlines"\r\nx,,')).toEqual([
      ["1,000", 'say "hi"', "two\nlines"],
      ["x", "", ""],
    ]);
  });
});
