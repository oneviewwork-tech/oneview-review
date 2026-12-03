/**
 * The scoring calendar. A working week runs Monday to Saturday, and a week
 * belongs to the month its Monday falls in. A month whose 1st isn't a
 * Monday gets a short Week 1 covering the 1st up to the day before that
 * month's first Monday, so every day belongs to a week of its own month -
 * never the tail of the previous month's last week, and never missing
 * (November 2026 is the one exception; see NO_LEADING_STUB below). A
 * week's Saturday can still land in the next month; that's cosmetic only
 * (see weekRange) and doesn't change which month the week itself belongs to.
 *
 * Dates are calendar days as "YYYY-MM-DD" strings in India time, the zone
 * everyone works in; comparing those strings compares the days.
 */

export interface ScoringWeek {
  week: number;
  /** Monday. */
  start: string;
  /** Saturday. */
  end: string;
}

const iso = (d: Date) => d.toISOString().slice(0, 10);

/** Today's calendar date in India time. */
export function todayInIndia(now: Date = new Date()): string {
  return iso(new Date(now.getTime() + 5.5 * 60 * 60 * 1000));
}

/**
 * November 2026 keeps the no-stub shape below even though every other month
 * now gets one: its Week 4 and Week 5 are both already fully scored for 25
 * people, so shifting week numbers to make room for a stub would collide
 * two different people's real, already-confirmed scores into one slot.
 * December's existing data had an empty Week 5 to shift into instead, which
 * is why December got the one-time migration but November didn't.
 */
const NO_LEADING_STUB = new Set(["2026-11"]);

/** The weeks of a month, `period` being the first of that month (UTC). */
export function weeksOf(period: Date): ScoringWeek[] {
  const y = period.getUTCFullYear();
  const m = period.getUTCMonth();
  const ym = `${y}-${String(m + 1).padStart(2, "0")}`;
  const first = new Date(Date.UTC(y, m, 1));
  const toMonday = (8 - first.getUTCDay()) % 7; // Sunday=0 → 1, Monday=1 → 0
  const out: ScoringWeek[] = [];
  // A month that doesn't open on a Monday gets a short Week 1 first, covering
  // the 1st up to the day before the first Monday - so those days belong to
  // a real, scorable week of their own instead of silently having no week.
  if (toMonday > 0 && !NO_LEADING_STUB.has(ym)) {
    out.push({ week: 1, start: iso(new Date(Date.UTC(y, m, 1))), end: iso(new Date(Date.UTC(y, m, toMonday))) });
  }
  for (let day = 1 + toMonday; new Date(Date.UTC(y, m, day)).getUTCMonth() === m; day += 7) {
    out.push({ week: out.length + 1, start: iso(new Date(Date.UTC(y, m, day))), end: iso(new Date(Date.UTC(y, m, day + 5))) });
  }
  return out;
}

const plusDays = (day: string, n: number) => iso(new Date(Date.parse(day + "T00:00:00Z") + n * 86_400_000));

/** Overdue from the Monday after: Saturday was the day to score it, Sunday is off. */
export const weekOverdue = (w: ScoringWeek, today: string) => plusDays(w.end, 2) <= today;

const lastDayOfMonth = (yyyyMm: string) => {
  const [y, m] = yyyyMm.split("-").map(Number);
  return iso(new Date(Date.UTC(y, m, 0)));
};

/**
 * "6–11 Oct". A week belongs to the month its Monday falls in, so its
 * Saturday can land in the next month (e.g. 30 Nov-5 Dec); printed, that
 * read as if the week had spilled into another month, so the label clips
 * to the Monday's own month's last day. The real end date (`w.end`) is
 * untouched - scoring and overdue checks still run through the real
 * Saturday, only the two or three digits shown to a person change.
 */
export function weekRange(w: ScoringWeek): string {
  const fmt = (s: string, withMonth: boolean) =>
    new Date(s + "T00:00:00Z").toLocaleDateString("en-IN", { day: "numeric", ...(withMonth ? { month: "short" } : {}), timeZone: "UTC" });
  const ownerMonth = w.start.slice(0, 7);
  const displayEnd = w.end.slice(0, 7) === ownerMonth ? w.end : lastDayOfMonth(ownerMonth);
  if (displayEnd === w.start) return fmt(w.start, true);
  return `${fmt(w.start, false)}–${fmt(displayEnd, true)}`;
}

/**
 * Why a week can't be scored yet, or null if it can. Weeks go in order: a
 * week can be scored any day, but only once the week before it has scores. A week
 * already scored stays open for corrections.
 */
export function weekLockReason(period: Date, week: number, scoredWeeks: Iterable<number>): string | null {
  const weeks = weeksOf(period);
  const w = weeks.find((x) => x.week === week);
  if (!w) return `This month has ${weeks.length} weeks.`;
  const scored = new Set(scoredWeeks);
  if (scored.has(week)) return null;
  for (let prev = 1; prev < week; prev++) {
    if (!scored.has(prev)) return `Score week ${prev} first.`;
  }
  return null;
}

/** Weeks past their Saturday (counted from the Monday after) with no score, in order. */
export function missedWeeks(period: Date, scoredWeeks: Iterable<number>, today: string): number[] {
  const scored = new Set(scoredWeeks);
  return weeksOf(period)
    .filter((w) => weekOverdue(w, today) && !scored.has(w.week))
    .map((w) => w.week);
}
