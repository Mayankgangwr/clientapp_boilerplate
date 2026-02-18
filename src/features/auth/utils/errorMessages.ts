export const errorMessages: Record<string, string> = {
  INVALID_CREDENTIALS: "Invalid email or password.",
  USER_NOT_FOUND: "Account not found.",
  EMAIL_ALREADY_EXISTS: "Email already registered.",
  TOKEN_EXPIRED: "Your session has expired. Please sign in again.",
  NETWORK_ERROR: "Network error. Please try again later.",
};

export const getErrorMessage = (code?: string) => {
  if (!code) return "Something went wrong. Please try again.";
  return errorMessages[code] ?? "Unexpected server error.";
};
