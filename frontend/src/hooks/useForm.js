import { useCallback, useState } from "react";
import { runValidators } from "../utils/validation";

/**
 * Minimal form state with inline validation.
 * Fields validate on blur and on submit, then re-validate on every keystroke
 * once they have an error so the message clears as soon as the input is fixed.
 */
export default function useForm({ initialValues, validators = {}, onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateField = useCallback(
    (name, nextValues) => {
      const validator = validators[name];
      if (!validator) return null;
      return validator(nextValues[name], nextValues);
    },
    [validators],
  );

  const handleChange = useCallback(
    (event) => {
      const { name, value } = event.target;
      const nextValues = { ...values, [name]: value };
      setValues(nextValues);

      if (errors[name] || touched[name]) {
        setErrors((current) => ({ ...current, [name]: validateField(name, nextValues) }));
      }
    },
    [values, errors, touched, validateField],
  );

  const handleBlur = useCallback(
    (event) => {
      const { name } = event.target;
      setTouched((current) => ({ ...current, [name]: true }));
      setErrors((current) => ({ ...current, [name]: validateField(name, values) }));
    },
    [values, validateField],
  );

  /** Merges server-side field errors (express-validator) into the form. */
  const setFieldErrors = useCallback((fieldErrors) => {
    setErrors((current) => ({ ...current, ...fieldErrors }));
  }, []);

  const handleSubmit = useCallback(
    async (event) => {
      event?.preventDefault();

      const nextErrors = runValidators(values, validators);
      setErrors(nextErrors);
      setTouched(Object.keys(validators).reduce((all, key) => ({ ...all, [key]: true }), {}));

      if (Object.keys(nextErrors).length) return;

      setIsSubmitting(true);
      try {
        await onSubmit(values, { setFieldErrors });
      } finally {
        setIsSubmitting(false);
      }
    },
    [values, validators, onSubmit, setFieldErrors],
  );

  return {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    setFieldErrors,
    setValues,
  };
}
