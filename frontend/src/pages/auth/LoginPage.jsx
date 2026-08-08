import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Mail } from "lucide-react";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import PasswordInput from "../../components/ui/PasswordInput";
import FormAlert from "../../components/common/FormAlert";
import useAuth from "../../hooks/useAuth";
import useToast from "../../hooks/useToast";
import useForm from "../../hooks/useForm";
import { getErrorMessage, getFieldErrors } from "../../utils/apiError";
import { validateEmail } from "../../utils/validation";
import PATHS from "../../routes/paths";

const validators = {
  email: (value) => validateEmail(value),
  password: (value) => (value ? null : "Password is required."),
};

export default function LoginPage() {
  const { login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [formError, setFormError] = useState(null);

  const redirectTo = location.state?.from?.pathname ?? PATHS.dashboard;

  const form = useForm({
    initialValues: { email: "", password: "" },
    validators,
    onSubmit: async (values, { setFieldErrors }) => {
      setFormError(null);
      try {
        const data = await login({ email: values.email.trim(), password: values.password });
        toast.success("Signed in", `Welcome back, ${data.user?.fullName ?? "there"}.`);
        navigate(redirectTo, { replace: true });
      } catch (error) {
        setFieldErrors(getFieldErrors(error));
        setFormError(getErrorMessage(error, "Could not sign you in."));
      }
    },
  });

  return (
    <>
      <h1 className="text-h2 font-extrabold text-ink lg:text-h1">Welcome back</h1>
      <p className="mt-1.5 text-sm text-ink-muted">Sign in to continue your DSA practice.</p>

      <form className="mt-7 space-y-4" onSubmit={form.handleSubmit} noValidate>
        <FormAlert>{formError}</FormAlert>

        <Input
          type="email"
          name="email"
          label="Email"
          autoComplete="email"
          placeholder="you@example.com"
          leftIcon={<Mail className="h-4 w-4" />}
          value={form.values.email}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
          error={form.errors.email}
        />

        <PasswordInput
          name="password"
          label="Password"
          autoComplete="current-password"
          placeholder="••••••••"
          value={form.values.password}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
          error={form.errors.password}
        />

        <div className="flex justify-end">
          <Link
            to={PATHS.forgotPassword}
            className="text-sm font-semibold text-coral-600 hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        <Button type="submit" size="lg" fullWidth loading={form.isSubmitting}>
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
