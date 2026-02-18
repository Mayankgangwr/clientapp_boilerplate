// features/auth/types.ts

export interface User {
  id: string;
  email: string;
  name: string;
  token: string;
  isEmailVerified?: boolean;
}

export interface LoginPayload {
  email: string;
  password: string;
  remember?: boolean;
}

export interface SignupPayload {
  name: string;
  email: string;
  password: string;
}

export interface VerifyOtpPayload {
  email: string;
  otp: string;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface ResetPasswordPayload {
  email: string;
  otp: string;
  newPassword: string;
}

export interface PasswordValidationError {
  minLength?: boolean;
  hasUpperCase?: boolean;
  hasLowerCase?: boolean;
  hasNumber?: boolean;
  hasSpecialChar?: boolean;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  step?: 'login' | 'signup' | 'verify-email' | 'verify-otp' | 'forgot-password' | 'reset-password';
  email?: string; // Store email temporarily during multi-step flows
}
