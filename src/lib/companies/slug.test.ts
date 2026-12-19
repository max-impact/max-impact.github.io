import { slugify } from "./slug";

describe("slugify", () => {
  it.each([
    ["LinkedIn", "linkedin"],
    ["Johnson & Johnson", "johnson-and-johnson"],
    ["The Campbell's Company", "the-campbell-s-company"],
    ["  HP Inc  ", "hp-inc"],
    ["Point32Health", "point32health"],
  ])("%s -> %s", (name, slug) => {
    expect(slugify(name)).toBe(slug);
  });
});
