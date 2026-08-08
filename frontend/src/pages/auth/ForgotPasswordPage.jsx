import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import PATHS from "../../routes/paths";

export default function ForgotPasswordPage() {
  return (
    <>
      <h1 className="text-h2 font-extrabold text-ink">Reset your password</h1>
      <p className="mt-1.5 text-sm text-ink-muted">
        We&apos;ll email you a link to set a new password.
      </p>

      <form className="mt-7 space-y-4" onSubmit={(event) => event.preventDefault()}>
        <Input
          type="email"
          name="email"
          label="Email"
          autoComplete="email"
          placeholder="you@example.com"
          leftIcon={<Mail className="h-4 w-4" />}
        />
        <Button type="submit" size="lg" fullWidth>
          Send reset link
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
