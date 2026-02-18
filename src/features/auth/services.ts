// features/auth/services.ts

import http from "@/services/http";
import type {
  LoginPayload,
  SignupPayload,
  User,
  VerifyOtpPayload,
  ForgotPasswordPayload,
  ResetPasswordPayload,
} from "./types";

/**
 * 🔐 Login user with email and password
 */
export const loginApi = async (payload: LoginPayload): Promise<User> => {
  const { data } = await http.post("/auth/login", payload);
  return data;
};

/**
 * 📝 Register new user
 */
export const signupApi = async (payload: SignupPayload): Promise<User> => {
  const { data } = await http.post("/auth/signup", payload);
  return data;
};

/**
 * 🚪 Logout user
 */
export const logoutApi = async (): Promise<void> => {
  await http.post("/auth/logout");
};

/**
 * ✅ Verify OTP (for email verification or password reset)
 */
export const verifyOtpApi = async (payload: VerifyOtpPayload): Promise<User> => {
  const { data } = await http.post("/auth/verify-otp", payload);
  return data;
};

/**
 * 🔗 Request password reset link (sends OTP to email)
 */
export const forgotPasswordApi = async (
  payload: ForgotPasswordPayload
): Promise<{ message: string }> => {
  const { data } = await http.post("/auth/forgot-password", payload);
  return data;
};

/**
 * 🔄 Reset password with OTP
 */
export const resetPasswordApi = async (
  payload: ResetPasswordPayload
): Promise<{ message: string }> => {
  const { data } = await http.post("/auth/reset-password", payload);
  return data;
};

/**
 * 📧 Resend verification OTP to email
 */
export const resendOtpApi = async (email: string): Promise<{ message: string }> => {
  const { data } = await http.post("/auth/resend-otp", { email });
  return data;
};