import { Outlet } from "react-router-dom";
import { BrainCircuit, CalendarClock, LineChart } from "lucide-react";
import Logo from "../components/common/Logo";
import AuthIllustration from "../components/common/AuthIllustration";
import DecorativeShapes from "../components/common/DecorativeShapes";
import { APP_TAGLINE } from "../utils/constants";

const HIGHLIGHTS = [
  { icon: BrainCircuit, label: "AI hints, reviews and complexity analysis" },
  { icon: CalendarClock, label: "Spaced revision so solutions actually stick" },
  { icon: LineChart, label: "Progress tracking across every platform" },
];

/**
 * Split-screen shell for the auth routes: brand panel on the left (hidden
 * below lg), form column on the right.
 */
export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-background lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <section className="relative hidden overflow-hidden border-r border-line bg-card lg:flex lg:flex-col lg:justify-between lg:p-12">
        <DecorativeShapes />

        <div className="relative">
          <Logo size="lg" />
          <p className="mt-10 max-w-md text-[2.5rem] font-extrabold leading-[1.1] tracking-tight text-ink">
            Solve. Revise.
            <br />
            <span className="text-coral-500">Master</span> the pattern.
          </p>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink-muted">{APP_TAGLINE}</p>
        </div>

        <div className="relative flex justify-center py-8">
          <AuthIllustration className="h-auto w-full max-w-sm" />
        </div>

        <ul className="relative space-y-3">
          {HIGHLIGHTS.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-3 text-sm font-medium text-ink-muted">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-coral-100 text-coral-600">
                <Icon className="h-[18px] w-[18px]" />
              </span>
              {label}
            </li>
          ))}
        </ul>
      </section>

      <section className="relative flex min-h-screen items-center justify-center px-4 py-12 sm:px-8">
        <div className="lg:hidden">
          <DecorativeShapes />
        </div>

        <div className="relative w-full max-w-md">
          <div className="mb-8 flex flex-col items-center text-center lg:hidden">
            <Logo size="md" />
            <p className="mt-3 text-sm text-ink-muted">{APP_TAGLINE}</p>
          </div>

          <div className="sb-card p-6 sm:p-8 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none">
            <Outlet />
          </div>
        </div>
      </section>
    </div>
  );
}
