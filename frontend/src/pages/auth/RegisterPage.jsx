import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, User } from "lucide-react";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import PasswordInput from "../../components/ui/PasswordInput";
import FormAlert from "../../components/common/FormAlert";
import useAuth from "../../hooks/useAuth";
import useToast from "../../hooks/useToast";
import useForm from "../../hooks/useForm";
import { getErrorMessage, getFieldErrors } from "../../utils/apiError";
import {
  MIN_PASSWORD_LENGTH,
  validateConfirmPassword,
  validateEmail,
  validateFullName,
  validatePassword,
} from "../../utils/validation";
import PATHS from "../../routes/paths";

const validators = {
  fullName: (value) => validateFullName(value),
  email: (value) => validateEmail(value),
  password: (value) => validatePassword(value),
  confirmPassword: (value, values) => validateConfirmPassword(value, values.password),
};

export default function RegisterPage() {
  const { register } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [formError, setFormError] = useState(null);

  const form = useForm({
    initialValues: { fullName: "", email: "", password: "", confirmPassword: "" },
    validators,
    onSubmit: async (values, { setFieldErrors }) => {
      setFormError(null);
      try {
        await register({
          fullName: values.fullName.trim(),
          email: values.email.trim(),
          password: values.password,
        });
        toast.success("Account created", "Check your inbox to verify your email, then sign in.");
        navigate(PATHS.login, { replace: true });
      } catch (error) {
        setFieldErrors(getFieldErrors(error));
        setFormError(getErrorMessage(error, "Could not create your account."));
      }
    },
  });

  return (
    <>
      <h1 className="text-h2 font-extrabold text-ink lg:text-h1">Create your account</h1>
      <p className="mt-1.5 text-sm text-ink-muted">
        Track problems, revise on schedule and learn with an AI mentor.
      </p>

      <form className="mt-7 space-y-4" onSubmit={form.handleSubmit} noValidate>
        <FormAlert>{formError}</FormAlert>

        <Input
          name="fullName"
          label="Full name"
          autoComplete="name"
          placeholder="Ada Lovelace"
          leftIcon={<User className="h-4 w-4" />}
          value={form.values.fullName}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
          error={form.errors.fullName}
        />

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
