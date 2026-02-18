// features/auth/index.ts

// Pages
export { LoginPage } from "./pages/LoginPage";
export { SignupPage } from "./pages/SignupPage";
export { VerifyOtpPage } from "./pages/VerifyOtp";
export { ForgotPasswordPage } from "./pages/ForgotPassword";
export { ResetPasswordPage } from "./pages/ResetPassword";

// Components
export { LoginForm } from "./components/LoginForm";
export { SignupForm } from "./components/SignupForm";
export { ForgotPasswordForm } from "./components/ForgotPasswordForm";
export { ResetPasswordForm } from "./components/ResetPasswordForm";

// Hooks
export { useAuth } from "./hooks/useAuth";
export { useOtp } from "./hooks/useOtp";

// Redux
export {
  authReducer,
  login,
  signup,
  logout,
  verifyOtp,
  forgotPassword,
  resetPassword,
  resendOtp,
  clearError,
  setStep,
  setEmail,
} from "./slice";

// Types
export type {
  User,
  LoginPayload,
  SignupPayload,
  VerifyOtpPayload,
  ForgotPasswordPayload,
  ResetPasswordPayload,
  PasswordValidationError,
  AuthState,
} from "./types";

// Utils
export {
  validateEmail,
  validatePassword,
  validateName,
  validateOtp,
  isPasswordValid,
  getPasswordErrorMessage,
  getFieldError,
} from "./utils/validation";
