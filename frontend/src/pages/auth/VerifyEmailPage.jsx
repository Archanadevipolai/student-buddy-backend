import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CircleAlert, Clock, MailCheck, RotateCcw, ServerCrash } from "lucide-react";
import Button from "../../components/ui/Button";
import LoadingState from "../../components/ui/LoadingState";
import * as authService from "../../services/authService";
import { getErrorMessage, getStatus } from "../../utils/apiError";
import PATHS from "../../routes/paths";

const STATUS = {
  verifying: "verifying",
  verified: "verified",
  invalid: "invalid",
  expired: "expired",
  error: "error",
};

/**
 * The backend answers 400 with one combined "Invalid or expired verification
 * token" message, so the expired variant is only shown when the copy says so.
 */
function resolveFailure(error) {
  if (getStatus(error) === 400) {
    return /expire/i.test(getErrorMessage(error, "")) ? STATUS.expired : STATUS.invalid;
  }
  return STATUS.error;
}

const OUTCOMES = {
  [STATUS.verified]: {
    icon: MailCheck,
    tone: "bg-success-soft text-success",
    title: "Email verified",
    description: "Your address is confirmed. You can sign in now.",
  },
  [STATUS.invalid]: {
    icon: CircleAlert,
    tone: "bg-error-soft text-error",
    title: "This link isn't valid",
    description: "The verification link is malformed or has already been used.",
  },
  [STATUS.expired]: {
    icon: Clock,
    tone: "bg-warning-soft text-warning",
    title: "This link has expired",
    description: "Verification links last 24 hours. Register again to get a fresh one.",
  },
  [STATUS.error]: {
    icon: ServerCrash,
    tone: "bg-error-soft text-error",
    title: "We couldn't verify your email",
    description: "Something went wrong on our side. Please try again in a moment.",
  },
};

export default function VerifyEmailPage() {
  const { token } = useParams();
  const [status, setStatus] = useState(token ? STATUS.verifying : STATUS.invalid);
  const [message, setMessage] = useState(null);
  const hasRun = useRef(false);

  const verify = useCallback(async () => {
    if (!token) return;
    setStatus(STATUS.verifying);
    setMessage(null);

    try {
      const data = await authService.verifyEmail(token);
      setStatus(STATUS.verified);
      setMessage(data?.message ?? null);
    } catch (error) {
      setStatus(resolveFailure(error));
      setMessage(getErrorMessage(error, null));
    }
  }, [token]);

  useEffect(() => {
    // StrictMode mounts twice in dev; verifying once keeps the request idempotent.
    if (hasRun.current) return;
    hasRun.current = true;
    verify();
  }, [verify]);

  if (status === STATUS.verifying) {
    return (
      <div className="py-6">
        <LoadingState label="Verifying your email…" />
      </div>
    );
  }

  const { icon: Icon, tone, title, description } = OUTCOMES[status];
  const isServerError = status === STATUS.error;

  return (
    <div className="text-center">
      <span className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${tone}`}>
        <Icon className="h-6 w-6" />
      </span>

      <h1 className="mt-5 text-h2 font-extrabold text-ink">{title}</h1>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">{message || description}</p>

      <div className="mt-7 space-y-3">
        {isServerError && (
          <Button
            size="lg"
            fullWidth
            variant="outline"
            leftIcon={<RotateCcw className="h-4 w-4" />}
            onClick={verify}
          >
            Try again
          </Button>
        )}

        <Button as={Link} to={PATHS.login} size="lg" fullWidth>
          Go to sign in
        </Button>

        {status === STATUS.expired && (
          <Link
            to={PATHS.register}
            className="block text-sm font-semibold text-coral-600 hover:underline"
          >
            Create a new account
          </Link>
        )}
      </div>
    </div>
  );
}
