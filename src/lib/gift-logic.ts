const ARABIC_INDIC = "٠١٢٣٤٥٦٧٨٩";
const EASTERN_ARABIC = "۰۱۲۳۴۵۶۷۸۹";

/** Turns Arabic-Indic and Persian digits into Latin digits and trims spaces. */
export function normalizeDigits(value: string): string {
  return value
    .replace(/[٠-٩]/g, (d) => String(ARABIC_INDIC.indexOf(d)))
    .replace(/[۰-۹]/g, (d) => String(EASTERN_ARABIC.indexOf(d)))
    .trim();
}

/** The gift opens when the typed word matches, whichever digits the keyboard writes. */
export function checkPassword(input: string, password: string): boolean {
  const typed = normalizeDigits(input).toLowerCase();
  return typed.length > 0 && typed === normalizeDigits(password).toLowerCase();
}

export function toArabicDigits(value: number, minLength = 1): string {
  return String(Math.max(0, Math.trunc(value)))
    .padStart(minLength, "0")
    .replace(/\d/g, (d) => ARABIC_INDIC[Number(d)] ?? d);
}

export type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
};

/** Whole days, hours, minutes and seconds from `now` until `target` (both in ms). */
export function getTimeLeft(target: number, now: number): TimeLeft {
  const diff = target - now;
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    done: false,
  };
}

/** Midnight that starts the given year, in the viewer's own time zone. */
export function newYearMidnight(year: number): number {
  return new Date(year, 0, 1, 0, 0, 0, 0).getTime();
}

export function formatClock(seconds: number): string {
  const safe = Number.isFinite(seconds) && seconds > 0 ? Math.floor(seconds) : 0;
  return `${toArabicDigits(Math.floor(safe / 60))}:${toArabicDigits(safe % 60, 2)}`;
}
