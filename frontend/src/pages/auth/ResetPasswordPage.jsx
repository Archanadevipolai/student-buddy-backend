import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import Button from "../../components/ui/Button";
import PasswordInput from "../../components/ui/PasswordInput";
import FormAlert from "../../components/common/FormAlert";
import useToast from "../../hooks/useToast";
import useForm from "../../hooks/useForm";
import * as authService from "../../services/authService";
import { getErrorMessage, getFieldErrors } from "../../utils/apiError";
import {
  MIN_PASSWORD_LENGTH,
  validateConfirmPassword,
  validatePassword,
} from "../../utils/validation";
import PATHS from "../../routes/paths";

const validators = {
  password: (value) => validatePassword(value),
  confirmPassword: (value, values) => validateConfirmPassword(value, values.password),
};

export default function ResetPasswordPage() {
  const { token } = useParams();
  const toast = useToast();
  const navigate = useNavigate();
  const [formError, setFormError] = useState(null);
  const [isDone, setIsDone] = useState(false);

  const form = useForm({
    initialValues: { password: "", confirmPassword: "" },
    validators,
    onSubmit: async (values, { setFieldErrors }) => {
      setFormError(null);
      try {
        await authService.resetPassword(token, { password: values.password });
        setIsDone(true);
        toast.success("Password updated", "Sign in with your new password.");
      } catch (error) {
        setFieldErrors(getFieldErrors(error));
        setFormError(getErrorMessage(error, "Could not reset your password."));
      }
    },
  });

  if (isDone) {
    return (
      <div className="text-center">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-success-soft text-success">
          <ShieldCheck className="h-6 w-6" />
        </span>
        <h1 className="mt-5 text-h2 font-extrabold text-ink">Password updated</h1>
        <p className="mt-2 text-sm text-ink-muted">
          Your password has been changed. You can sign in with it now.
        </p>
        <Button size="lg" fullWidth className="mt-7" onClick={() => navigate(PATHS.login)}>
          Go to sign in
        </Button>
      </div>
    );
  }

  return (
    <>
      <h1 className="text-h2 font-extrabold text-ink lg:text-h1">Choose a new password</h1>
      <p className="mt-1.5 text-sm text-ink-muted">
        Make it something you haven&apos;t used before.
      </p>

      <form className="mt-7 space-y-4" onSubmit={form.handleSubmit} noValidate>
        <FormAlert>{formError}</FormAlert>

        <PasswordInput
          name="password"
          label="New password"
          autoComplete="new-password"
          placeholder="••••••••"
          hint={`At least ${MIN_PASSWORD_LENGTH} characters.`}
          value={form.values.password}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
          error={form.errors.password}
        />

        <PasswordInput
          name="confirmPassword"
          label="Confirm password"
          autoComplete="new-password"
          placeholder="••••••••"
          value={form.values.confirmPassword}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
          error={form.errors.confirmPassword}
        />

        <Button type="submit" size="lg" fullWidth loading={form.isSubmitting}>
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
