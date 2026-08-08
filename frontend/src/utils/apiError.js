/**
 * Normalizes anything axios can reject with into a message we can show.
 * The backend replies either { message } or, from express-validator,
 * { errors: [{ path, msg }] }.
 */
export function getErrorMessage(error, fallback = "Something went wrong. Please try again.") {
  const data = error?.response?.data;

  if (Array.isArray(data?.errors) && data.errors.length) {
    return data.errors.map((item) => item.msg).join(" ");
  }

  if (typeof data?.message === "string" && data.message) return data.message;
  if (error?.code === "ERR_NETWORK") return "Cannot reach the server. Is the backend running?";
  if (typeof error?.message === "string" && error.message) return error.message;

  return fallback;
}

/** Maps express-validator errors onto per-field messages for inline display. */
export function getFieldErrors(error) {
  const errors = error?.response?.data?.errors;
  if (!Array.isArray(errors)) return {};

  return errors.reduce((accumulator, item) => {
    const field = item.path ?? item.param;
    if (field && !accumulator[field]) accumulator[field] = item.msg;
    return accumulator;
  }, {});
}

export function getStatus(error) {
  return error?.response?.status ?? null;
}
