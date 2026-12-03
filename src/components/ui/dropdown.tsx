"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Search } from "lucide-react";
import { cn } from "@/lib/utils";

export interface DropdownOption {
  value: string;
  label: string;
  hint?: string;
}

export interface DropdownProps {
  options: DropdownOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  /** When set, a hidden <input> keeps this dropdown usable inside a plain <form action={serverAction}>. */
  name?: string;
  disabled?: boolean;
  className?: string;
  id?: string;
  /** A text box inside the open popup that filters options by label/hint - for long lists where scrolling to find one is impractical. */
  searchable?: boolean;
}

/** Matches the menu's max-height below, used to decide which way to open. */
const MENU_MAX_H = 264;

export function Dropdown({ options, value, onChange, placeholder = "Select…", name, disabled, className, id, searchable }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const [openUp, setOpenUp] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [query, setQuery] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const selectedIndex = useMemo(() => options.findIndex((o) => o.value === value), [options, value]);
  const selected = selectedIndex >= 0 ? options[selectedIndex] : undefined;

  // The list actually shown/navigated: unfiltered unless searchable and
  // something is typed, so every other caller of Dropdown behaves exactly
  // as before.
  const visible = useMemo(() => {
    if (!searchable || !query.trim()) return options;
    const q = query.trim().toLowerCase();
    return options.filter((o) => o.label.toLowerCase().includes(q) || o.hint?.toLowerCase().includes(q));
  }, [options, searchable, query]);

  useEffect(() => {
    function onPointerDown(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  // Keep the highlighted option in view when moving with the keyboard.
  useEffect(() => {
    if (!open || activeIndex < 0) return;
    listRef.current?.querySelectorAll("[role=option]")[activeIndex]?.scrollIntoView({ block: "nearest" });
  }, [open, activeIndex]);

  // Re-aim the highlight at the start of the list whenever filtering
  // changes what's visible, so it never points past the end or at
  // something that's since been filtered out. Adjusted during render
  // (comparing against the last-seen list) rather than in an effect, so it
  // takes effect in the same commit as the filter instead of one frame late.
  const [lastVisible, setLastVisible] = useState(visible);
  if (open && visible !== lastVisible) {
    setLastVisible(visible);
    setActiveIndex(visible.length ? 0 : -1);
  }

  function openMenu() {
    if (disabled) return;
    if (triggerRef.current) {
      // Open upward when the menu would otherwise run past the bottom of
      // the viewport and there is more room above.
      const rect = triggerRef.current.getBoundingClientRect();
      const below = window.innerHeight - rect.bottom;
      const above = rect.top;
      const needed = Math.min(MENU_MAX_H, options.length * 40 + 8);
      setOpenUp(below < needed && above > below);
    }
    setQuery("");
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0);
    setOpen(true);
    if (searchable) setTimeout(() => searchRef.current?.focus(), 0);
  }

  function commit(index: number) {
    const option = visible[index];
    if (!option) return;
    onChange(option.value);
    setOpen(false);
    triggerRef.current?.focus();
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (disabled) return;

    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        openMenu();
      }
      return;
    }

    switch (e.key) {
      case "Escape":
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
        break;
      case "Tab":
        setOpen(false);
        break;
      case "ArrowDown":
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, visible.length - 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
        break;
      case "Home":
        e.preventDefault();
        setActiveIndex(0);
        break;
      case "End":
        e.preventDefault();
        setActiveIndex(visible.length - 1);
        break;
      case "Enter":
        e.preventDefault();
        commit(activeIndex);
        break;
      case " ":
        // A space is a real character while typing a search query.
        if (searchable) break;
        e.preventDefault();
        commit(activeIndex);
        break;
      default:
        // Type-ahead jump only applies when there's no search box doing
        // the same job with full words.
        if (!searchable && e.key.length === 1 && /\S/.test(e.key)) {
          const from = activeIndex + 1;
          const ordered = [...visible.slice(from), ...visible.slice(0, from)];
          const hit = ordered.find((o) => o.label.toLowerCase().startsWith(e.key.toLowerCase()));
          if (hit) setActiveIndex(visible.indexOf(hit));
        }
    }
  }

  const listboxId = id ? `${id}-listbox` : undefined;

  return (
    <div ref={rootRef} className={cn("relative", className)} onKeyDown={open && searchable ? undefined : onKeyDown}>
      {name && <input type="hidden" name={name} value={value} />}
      <button
        ref={triggerRef}
        type="button"
        id={id}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : openMenu())}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        className={cn(
          "flex h-10 w-full items-center justify-between gap-2 rounded-lg border border-input bg-card px-3 text-base sm:text-sm shadow-xs transition-ui",
          "hover:border-brand/40 focus-visible:outline-none focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/25",
          open && "border-brand ring-2 ring-brand/25",
          disabled && "cursor-not-allowed opacity-50"
        )}
      >
        <span className={cn("truncate", !selected && "text-muted-foreground")}>{selected?.label ?? placeholder}</span>
        <ChevronDown
          className={cn("h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-150", open && "rotate-180")}
        />
      </button>

      {open && (
        <div
          ref={listRef}
          className={cn(
            "popover-panel absolute z-40 w-full overflow-hidden p-1",
            openUp ? "bottom-full mb-1.5 animate-scale-in" : "top-full mt-1.5 animate-slide-down"
          )}
        >
          {searchable && (
            <div className="relative mb-1 border-b border-border-subtle p-1 pb-1.5">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <input
                ref={searchRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Search…"
                aria-label="Search options"
                className="h-9 w-full rounded-md border-0 bg-transparent pl-8 pr-2 text-sm outline-none placeholder:text-muted-foreground"
              />
            </div>
          )}
          <div
            id={listboxId}
            role="listbox"
            aria-activedescendant={activeIndex >= 0 ? `${id ?? "dd"}-opt-${activeIndex}` : undefined}
            className="max-h-[220px] overflow-auto"
          >
            {visible.length === 0 && <p className="px-3 py-2 text-sm text-muted-foreground">No options</p>}
            {visible.map((opt, i) => {
              const isSelected = opt.value === value;
              const isActive = i === activeIndex;
              return (
                <button
                  key={opt.value}
                  id={`${id ?? "dd"}-opt-${i}`}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  tabIndex={-1}
                  onMouseEnter={() => setActiveIndex(i)}
                  onClick={() => commit(i)}
                  className={cn(
                    "flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-2 text-left text-sm transition-colors duration-100",
                    isSelected && "font-medium text-brand",
                    isActive ? "bg-brand-subtle" : "bg-transparent",
                    !isSelected && !isActive && "text-foreground"
                  )}
                >
                  <span className="truncate">
                    {opt.label}
                    {opt.hint && <span className="ml-1.5 text-metadata">{opt.hint}</span>}
                  </span>
                  {isSelected && <Check className="h-3.5 w-3.5 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
