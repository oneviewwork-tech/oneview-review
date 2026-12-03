"use client";

import { useActionState, useState } from "react";
import { AlertCircle, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { authenticate } from "./actions";

const FIELD =
  "h-12 w-full rounded-xl border-0 bg-white px-4 text-[14px] text-foreground outline-none transition " +
  "placeholder:text-muted-foreground shadow-sm " +
  "focus:ring-2 focus:ring-white/80";

export function LoginForm() {
  const [errorMessage, formAction, isPending] = useActionState(authenticate, undefined);
  const [showPassword, setShowPassword] = useState(false);
  const [capsLock, setCapsLock] = useState(false);

  const trackCaps = (e: React.KeyboardEvent<HTMLInputElement>) =>
    setCapsLock(e.getModifierState?.("CapsLock") ?? false);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="email" className="mb-1.5 block text-[13px] font-medium text-white/85">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoFocus
          autoComplete="username"
          placeholder="Enter your work email"
          className={FIELD}
        />
      </div>

      <div>
        <label htmlFor="password" className="mb-1.5 block text-[13px] font-medium text-white/85">
          Password
        </label>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            required
            autoComplete="current-password"
            placeholder="Enter your password"
            onKeyUp={trackCaps}
            onKeyDown={trackCaps}
            aria-describedby={capsLock ? "caps-warning" : undefined}
            className={cn(FIELD, "pr-12")}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="absolute right-1.5 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground transition-ui hover:bg-accent hover:text-foreground active:scale-95"
          >
            {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        </div>
      </div>

      {/* No "forgot password" here - the password lives in People, not
          Review, so this says where to actually change it. */}
      <div className="flex min-h-4 items-center justify-end text-xs">
        {capsLock ? (
          <p id="caps-warning" role="status" className="animate-fade-up flex items-center gap-1.5 font-medium text-warning">
            <span aria-hidden className="inline-block size-1.5 rounded-full bg-warning" />
            Caps Lock is on
          </p>
        ) : (
          <span className="text-white/60">Change your password in ONEVIEW People</span>
        )}
      </div>

      {errorMessage && (
        <p
          role="alert"
          className="animate-fade-up flex items-start gap-2 rounded-xl border border-destructive/30 bg-destructive-subtle px-3 py-2.5 text-sm text-destructive"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          {errorMessage}
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        loading={isPending}
        className="h-12 w-full rounded-xl bg-brand text-[14px] font-bold uppercase tracking-wide text-brand-foreground shadow-[0_12px_24px_-10px_rgb(8_102_255/0.6)] hover:bg-brand-hover"
      >
        {isPending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
