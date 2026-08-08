import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import Button from "../components/ui/Button";
import DecorativeShapes from "../components/common/DecorativeShapes";
import PATHS from "../routes/paths";

export default function NotFoundPage() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <DecorativeShapes />
      <div className="relative">
        <span className="inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-coral-100 text-coral-600">
          <Compass className="h-7 w-7" />
        </span>
        <p className="mt-6 font-mono text-sm font-semibold text-coral-600">404</p>
        <h1 className="mt-2 text-display font-extrabold text-ink">Page not found</h1>
        <p className="mx-auto mt-3 max-w-md text-base text-ink-muted">
          That route doesn&apos;t exist. Let&apos;s get you back to your practice queue.
        </p>
        <Button as={Link} to={PATHS.dashboard} size="lg" className="mt-8">
          Back to dashboard
        </Button>
      </div>
    </div>
  );
}
