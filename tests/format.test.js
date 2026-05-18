import { describe, expect, it } from "vitest";
import { normalizeText, parsePrice } from "../lib/format";

describe("format helpers", () => {
  it("parses AZN prices into numbers", () => {
    expect(parsePrice("29.90 AZN")).toBe(29.9);
    expect(parsePrice("7,80 AZN")).toBe(7.8);
  });

  it("normalizes Azerbaijani text for matching", () => {
    expect(normalizeText("Pişik yemi")).toBe("pisik yemi");
    expect(normalizeText("Ən yaxşı seçim")).toBe("en yaxsi secim");
  });
});
