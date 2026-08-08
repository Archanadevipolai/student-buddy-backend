import { Outlet } from "react-router-dom";
import Logo from "../components/common/Logo";
import DecorativeShapes from "../components/common/DecorativeShapes";
import { APP_TAGLINE } from "../utils/constants";

/** Centered shell for sign-in / sign-up screens. */
export default function AuthLayout() {
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <DecorativeShapes />
      <div className="relative w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <Logo size="lg" />
          <p className="mt-3 text-sm text-ink-muted">{APP_TAGLINE}</p>
        </div>
        <div className="sb-card p-6 sm:p-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
