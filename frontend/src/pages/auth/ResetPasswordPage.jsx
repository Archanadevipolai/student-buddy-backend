import { Link } from "react-router-dom";
import { Lock } from "lucide-react";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import PATHS from "../../routes/paths";

export default function ResetPasswordPage() {
  return (
    <>
      <h1 className="text-h2 font-extrabold text-ink">Choose a new password</h1>
      <p className="mt-1.5 text-sm text-ink-muted">
        Make it something you haven&apos;t used before.
      </p>

      <form className="mt-7 space-y-4" onSubmit={(event) => event.preventDefault()}>
        <Input
          type="password"
          name="password"
          label="New password"
          autoComplete="new-password"
          placeholder="••••••••"
          leftIcon={<Lock className="h-4 w-4" />}
        />
        <Input
          type="password"
          name="confirmPassword"
          label="Confirm password"
          autoComplete="new-password"
          placeholder="••••••••"
          leftIcon={<Lock className="h-4 w-4" />}
        />
        <Button type="submit" size="lg" fullWidth>
          Update password
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-muted">
        <Link to={PATHS.login} className="font-semibold text-coral-600 hover:underline">
          Back to sign in
        </Link>
      </p>
    </>
  );
}
