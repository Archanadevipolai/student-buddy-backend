/** Client-side rules mirroring src/validators/auth.validator.js on the backend. */

export const MIN_PASSWORD_LENGTH = 6;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateFullName(value) {
  if (!value?.trim()) return "Full name is required.";
  return null;
}

export function validateEmail(value) {
  if (!value?.trim()) return "Email is required.";
  if (!EMAIL_PATTERN.test(value.trim())) return "Please enter a valid email.";
  return null;
}

export function validatePassword(value, { required = true } = {}) {
  if (!value) return required ? "Password is required." : null;
  if (value.length < MIN_PASSWORD_LENGTH) {
    return `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
  }
  return null;
}

export function validateConfirmPassword(value, password) {
  if (!value) return "Please confirm your password.";
  if (value !== password) return "Passwords do not match.";
  return null;
}

/** Runs a { field: validatorFn } map and returns only the fields that failed. */
export function runValidators(values, validators) {
  return Object.entries(validators).reduce((errors, [field, validator]) => {
    const message = validator(values[field], values);
    if (message) errors[field] = message;
    return errors;
  }, {});
}
