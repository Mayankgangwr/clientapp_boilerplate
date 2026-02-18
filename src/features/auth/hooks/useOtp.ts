// features/auth/hooks/useOtp.ts

import { useEffect, useState } from "react";
import { resendOtpApi } from "../services";

const OTP_EXPIRY_TIME = 60; // seconds

/**
 * Custom hook for OTP management
 * Handles OTP timer, resend functionality, and error states
 */
export const useOtp = () => {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [timer, setTimer] = useState(OTP_EXPIRY_TIME);
  const [canResend, setCanResend] = useState(false);

  // ⏱️ Countdown timer for OTP expiry
  useEffect(() => {
    if (timer === 0) {
      setCanResend(true);
      return;
    }

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  // 📤 Resend OTP to email
  const resendOtp = async (email: string) => {
    try {
      setLoading(true);
      setError(null);

      await resendOtpApi(email);

      // Reset timer for new OTP
      setTimer(OTP_EXPIRY_TIME);
      setCanResend(false);
      setOtp("");
    } catch (err: any) {
      setError(
        err.response?.data?.message || "Failed to resend OTP. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // ✅ Verify OTP (handled by Redux action)
  const verifyOtp = async () => {
    try {
      setLoading(true);
      setError(null);

      // OTP verification is handled via Redux/API action
      // This hook just manages the OTP input and resend state
    } catch (err: any) {
      setError("Invalid or expired OTP");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    otp,
    setOtp,
    timer,
    canResend,
    loading,
    error,
    setError,
    resendOtp,
    verifyOtp,
  };
};
