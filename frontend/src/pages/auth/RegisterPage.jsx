import { Link } from "react-router-dom";
import { Lock, Mail, User } from "lucide-react";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import PATHS from "../../routes/paths";

export default function RegisterPage() {
  return (
    <>
      <h1 className="text-h2 font-extrabold text-ink">Create your account</h1>
      <p className="mt-1.5 text-sm text-ink-muted">
        Track problems, revise on schedule and learn with an AI mentor.
      </p>

      <form className="mt-7 space-y-4" onSubmit={(event) => event.preventDefault()}>
        <Input
          name="name"
          label="Full name"
          autoComplete="name"
          placeholder="Ada Lovelace"
          leftIcon={<User className="h-4 w-4" />}
        />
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
          autoComplete="new-password"
          placeholder="••••••••"
          hint="At least 8 characters."
          leftIcon={<Lock className="h-4 w-4" />}
        />

        <Button type="submit" size="lg" fullWidth>
          Create account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-muted">
        Already have an account?{" "}
        <Link to={PATHS.login} className="font-semibold text-coral-600 hover:underline">
          Sign in
        </Link>
      </p>
    </>
  );
}
