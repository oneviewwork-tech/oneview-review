"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Shows the People photo with initials as a fallback.
 */
export function Avatar({ name, className, employeeId, peopleEmployeeId, photoUrl, title }: {
  name: string;
  className?: string;
  employeeId?: string;
  peopleEmployeeId?: string | null;
  photoUrl?: string;
  title?: string;
}) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const id = peopleEmployeeId || employeeId;
  const src = photoUrl ?? (id ? `/api/people-photo/${encodeURIComponent(id)}${peopleEmployeeId ? "?source=people" : ""}` : undefined);
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <span
      aria-hidden
      title={title}
      className={cn(
        "relative flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted text-[11px] font-semibold text-muted-foreground ring-1 ring-inset ring-border",
        className
      )}
    >
      {initials}
      {src && failedSrc !== src && (
        // eslint-disable-next-line @next/next/no-img-element -- authenticated People thumbnail route
        <img src={src} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" onError={() => setFailedSrc(src)} />
      )}
    </span>
  );
}
