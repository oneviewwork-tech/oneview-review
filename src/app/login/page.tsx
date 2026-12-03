import { AlertCircle, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { BrandLogo } from "@/components/shared/brand-logo";
import RibbonGlow from "@/components/shared/ribbon-glow";
import { LoginForm } from "./login-form";

/** People's own sign-in hands the employee straight over (see /sso). */
const peopleHandoffUrl = () => {
  const base = process.env.PEOPLE_APP_URL?.replace(/\/+$/, "");
  return base ? `${base}/api/sso/review` : null;
};

const SSO_ERRORS: Record<string, string> = {
  expired: "That sign-in link from ONEVIEW People has expired. Open Performance from People again.",
  invalid: "We couldn't verify that sign-in link. Open Performance from People again, or sign in below.",
  inactive: "Your account isn't active in ONEVIEW Review. Contact your HR team.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ passwordChanged?: string; sso?: string }>;
}) {
  const { passwordChanged, sso } = await searchParams;
  const handoff = peopleHandoffUrl();

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div aria-hidden className="absolute inset-0">
        <RibbonGlow
          style={{ position: "absolute", inset: 0 }}
          background="#060912"
          color1="#0866ff"
          color2="#7b61ff"
          speed={35}
        />
      </div>
      {/* Scrim: strongest at the edges that carry text/the card, so the
          glow still reads clearly in the middle. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-br from-black/45 via-black/10 to-black/45"
      />

      <div className="relative z-10 flex min-h-screen flex-col justify-center px-6 py-12 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-16 xl:px-24">
        {/* ── Brand side ──────────────────────────────────────────── */}
        <div className="mb-10 max-w-xl text-white lg:mb-0">
          <BrandLogo brand="all" className="text-white [&_*]:!text-white" />
          <h1 className="mt-8 text-[clamp(2.25rem,6vw,4rem)] font-black uppercase leading-[0.95] tracking-tight">
            Score.
            <br />
            Confirm.
            <br />
            Send.
          </h1>
          <p className="mt-5 max-w-sm text-base text-white/75 sm:text-lg">
            Every month&apos;s feedback, reviewed and on its way to HR, without the back-and-forth.
          </p>
        </div>

        {/* ── Sign-in card ────────────────────────────────────────── */}
        <div className="w-full max-w-[460px] rounded-[1.75rem] border border-white/15 bg-white/10 p-8 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.5)] backdrop-blur-2xl sm:p-10">
          {passwordChanged && (
            <p role="status" className="mb-5 flex items-center gap-2 rounded-xl border border-success/30 bg-success-subtle px-3 py-2.5 text-sm text-success">
              <CheckCircle2 className="size-4 shrink-0" />
              Password updated. Sign in with your new password.
            </p>
          )}
          {sso && (
            <p role="alert" className="mb-5 flex items-start gap-2 rounded-xl border border-destructive/30 bg-destructive-subtle px-3 py-2.5 text-sm text-destructive">
              <AlertCircle className="mt-0.5 size-4 shrink-0" />
              {SSO_ERRORS[sso] ?? SSO_ERRORS.invalid}
            </p>
          )}

          <LoginForm />

          {handoff && (
            <>
              <div className="my-6 flex items-center gap-3 text-xs font-semibold tracking-wide text-white/50">
                <span className="h-px flex-1 bg-white/20" />
                OR
                <span className="h-px flex-1 bg-white/20" />
              </div>
              <a
                href={handoff}
                className="group flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-white text-[14px] font-semibold text-foreground transition hover:bg-white/90"
              >
                Continue with ONEVIEW People
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </>
          )}

          <p className="mt-6 text-center text-sm text-white/70">
            Don&apos;t have an account? <span className="font-semibold text-white">Ask your HR team</span>
          </p>
        </div>
      </div>
    </div>
  );
}
