// features/auth/hooks/useAuth.ts

import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import {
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
} from "../slice";
import type {
  LoginPayload,
  SignupPayload,
  VerifyOtpPayload,
  ForgotPasswordPayload,
  ResetPasswordPayload,
} from "../types";

/**
 * Custom hook for authentication operations
 * Provides access to auth state and all auth methods
 */
export const useAuth = () => {
  const dispatch = useAppDispatch();
  const auth = useAppSelector((state) => state.auth);

  return {
    // State
    user: auth.user,
    isAuthenticated: auth.isAuthenticated,
    loading: auth.loading,
    error: auth.error,
    step: auth.step,
    email: auth.email,

    // Actions
    login: (payload: LoginPayload) => dispatch(login(payload)),
    signup: (payload: SignupPayload) => dispatch(signup(payload)),
    logout: () => dispatch(logout()),
    verifyOtp: (payload: VerifyOtpPayload) => dispatch(verifyOtp(payload)),
    forgotPassword: (payload: ForgotPasswordPayload) => dispatch(forgotPassword(payload)),
    resetPassword: (payload: ResetPasswordPayload) => dispatch(resetPassword(payload)),
    resendOtp: (email: string) => dispatch(resendOtp(email)),
    clearError: () => dispatch(clearError()),
    setStep: (step: typeof auth.step) => dispatch(setStep(step)),
    setEmail: (email: string) => dispatch(setEmail(email)),
  };
};
