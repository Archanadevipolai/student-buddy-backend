import { Link } from "react-router-dom";
import { Lock, Mail } from "lucide-react";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import PATHS from "../../routes/paths";

export default function LoginPage() {
  return (
    <>
      <h1 className="text-h2 font-extrabold text-ink">Welcome back</h1>
      <p className="mt-1.5 text-sm text-ink-muted">
        Sign in to continue your DSA practice.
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
        <Input
          type="password"
          name="password"
          label="Password"
          autoComplete="current-password"
          placeholder="••••••••"
          leftIcon={<Lock className="h-4 w-4" />}
        />

        <div className="flex justify-end">
          <Link
            to={PATHS.forgotPassword}
            className="text-sm font-semibold text-coral-600 hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        <Button type="submit" size="lg" fullWidth>
          Sign in
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-muted">
        New here?{" "}
        <Link to={PATHS.register} className="font-semibold text-coral-600 hover:underline">
          Create an account
        </Link>
      </p>
    </>
  );
}
