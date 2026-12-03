"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { CalendarDays } from "lucide-react";
import { Dropdown } from "@/components/ui/dropdown";

/**
 * Which review month HR is looking at.
 *
 * Necessary the moment submitting became month-aware: feedback for a month
 * is usually written in the first days of the next one, so without this the
 * dashboard would open on a fresh month and report zero while the cycle
 * everyone is actually working sat one month back, invisible.
 */
export function PeriodFilter({
  periods,
  defaultValue,
}: {
  periods: { value: string; label: string }[];
  /**
   * What the page actually shows when the URL has no `period` - pass the
   * page's own computed default (e.g. `periodInPlay()`'s result), not just
   * the newest month. Without this the dropdown falls back to
   * `periods[0]`, which silently disagrees with any page whose default
   * isn't simply "the newest month" (Reviews looks back during the first
   * few days of a new month) - the dropdown then shows the wrong month
   * selected, and re-picking that same wrongly-shown value is a no-op
   * (same URL, no navigation), which reads as "the dropdown doesn't work".
   */
  defaultValue?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const fallback = defaultValue ?? periods[0]?.value ?? "";
  const current = searchParams.get("period") ?? fallback;

  return (
    <div className="flex w-full items-center gap-1.5 sm:w-auto">
      <CalendarDays className="h-4 w-4 text-muted-foreground" aria-hidden />
      <Dropdown
        className="w-full sm:w-44"
        value={current}
        onChange={(value) => {
          const params = new URLSearchParams(searchParams.toString());
          if (value === fallback) params.delete("period");
          else params.set("period", value);
          const qs = params.toString();
          router.push(qs ? `${pathname}?${qs}` : pathname);
        }}
        options={periods}
      />
    </div>
  );
}
