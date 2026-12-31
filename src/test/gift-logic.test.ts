import { describe, expect, it } from "vitest";

import {
  checkPassword,
  formatClock,
  getTimeLeft,
  newYearMidnight,
  toArabicDigits,
} from "@/lib/gift-logic";

describe("gift password", () => {
  it("opens with the right word in Latin or Arabic digits", () => {
    expect(checkPassword("2027", "2027")).toBe(true);
    expect(checkPassword(" ٢٠٢٧ ", "2027")).toBe(true);
  });

  it("stays locked for a wrong or empty word", () => {
    expect(checkPassword("2026", "2027")).toBe(false);
    expect(checkPassword("", "2027")).toBe(false);
    expect(checkPassword("   ", "2027")).toBe(false);
  });
});

describe("countdown to the new year", () => {
  const target = newYearMidnight(2027);

  it("splits the remaining time into days, hours, minutes and seconds", () => {
    const now = target - ((3 * 86400 + 7 * 3600 + 5 * 60 + 9) * 1000 + 400);
    expect(getTimeLeft(target, now)).toEqual({
      days: 3,
      hours: 7,
      minutes: 5,
      seconds: 9,
      done: false,
    });
  });

  it("is done at midnight and after it", () => {
    expect(getTimeLeft(target, target).done).toBe(true);
    expect(getTimeLeft(target, target + 5000)).toEqual({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      done: true,
    });
  });

  it("is not done one second before midnight", () => {
    expect(getTimeLeft(target, target - 1000)).toMatchObject({ seconds: 1, done: false });
  });
});

describe("arabic numerals", () => {
  it("pads and converts", () => {
    expect(toArabicDigits(7, 2)).toBe("٠٧");
    expect(toArabicDigits(2027)).toBe("٢٠٢٧");
    expect(formatClock(125)).toBe("٢:٠٥");
    expect(formatClock(Number.NaN)).toBe("٠:٠٠");
  });
});
