import { useState } from "react";
import { Link } from "react-router-dom";
import { MailCheck, Mail } from "lucide-react";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import FormAlert from "../../components/common/FormAlert";
import useToast from "../../hooks/useToast";
import useForm from "../../hooks/useForm";
import * as authService from "../../services/authService";
import { getErrorMessage, getFieldErrors } from "../../utils/apiError";
import { validateEmail } from "../../utils/validation";
import PATHS from "../../routes/paths";

const validators = { email: (value) => validateEmail(value) };

export default function ForgotPasswordPage() {
  const toast = useToast();
  const [formError, setFormError] = useState(null);
  const [sentTo, setSentTo] = useState(null);

  const form = useForm({
    initialValues: { email: "" },
    validators,
    onSubmit: async (values, { setFieldErrors }) => {
      setFormError(null);
      const email = values.email.trim();
      try {
        await authService.forgotPassword({ email });
        setSentTo(email);
        toast.success("Reset link sent", "Check your inbox for the reset email.");
      } catch (error) {
        setFieldErrors(getFieldErrors(error));
        setFormError(getErrorMessage(error, "Could not send the reset email."));
      }
    },
  });

  if (sentTo) {
    return (
      <div className="text-center">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-success-soft text-success">
          <MailCheck className="h-6 w-6" />
        </span>
        <h1 className="mt-5 text-h2 font-extrabold text-ink">Check your inbox</h1>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          We sent a password reset link to <span className="font-semibold text-ink">{sentTo}</span>.
          It expires in 15 minutes.
        </p>

        <Button as={Link} to={PATHS.login} size="lg" fullWidth className="mt-7">
          Back to sign in
        </Button>
        <button
          type="button"
          onClick={() => setSentTo(null)}
          className="mt-4 text-sm font-semibold text-coral-600 hover:underline"
        >
          Use a different email
        </button>
      </div>
    );
  }

  return (
    <>
      <h1 className="text-h2 font-extrabold text-ink lg:text-h1">Reset your password</h1>
      <p className="mt-1.5 text-sm text-ink-muted">
        We&apos;ll email you a link to set a new password.
      </p>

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

        <Button type="submit" size="lg" fullWidth loading={form.isSubmitting}>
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
