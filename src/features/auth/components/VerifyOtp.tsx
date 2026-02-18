import type React from "react";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useForm, fieldValidators } from "../hooks/useForm";
import { CardContent } from "@/components/Card";
import { Input } from "@/components/InputField";
import { Button } from "@/components/Button";
import { Form } from "@/components/Form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useOtp } from "../hooks/useOtp";
import { ArrowLeft, Check } from "lucide-react";

const VerifyOtpForm: React.FC = () => {
  const { verifyOtp, loading, error, email: authEmail } = useAuth();
  const { timer, canResend, resendOtp, loading: otpLoading } = useOtp();
  const location = useLocation();
  const navigate = useNavigate();

  const email = (location.state?.email as string) || authEmail || "";
  const [success, setSuccess] = useState(false);

  // Initialize form with validation
  const form = useForm(
    {
      otp: { initialValue: "", validate: fieldValidators.otp },
    },
    (values) => {
      verifyOtp({ email, otp: values.otp as string });
      // If verification successful, show success state
      if (!error) {
        setSuccess(true);
        setTimeout(() => {
          navigate("/dashboard");
        }, 2000);
      }
    },
  );

  const handleResend = () => {
    resendOtp(email);
  };

  if (success) {
    return (
      <CardContent className="w-full text-white text-center">
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center">
            <Check size={32} className="text-green-400" />
          </div>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold mb-2">Email Verified!</h2>
        <p className="text-white/60 mb-6">
          Your email has been successfully verified. Redirecting to dashboard...
        </p>
      </CardContent>
    );
  }

  return (
    <>
      {/* Form */}
      <Form onSubmit={form.handleSubmit} className="space-y-4">
        {/* OTP Input */}
        <div>
          <label className="block text-xs md:text-sm text-white/70 mb-2 font-medium">
            Verification Code
          </label>
          <Input
            placeholder="000000"
            maxLength={6}
            className={`text-center text-2xl tracking-widest font-bold transition ${
              form.getFieldError("otp")
                ? "border-red-500 focus:ring-red-500/50"
                : "focus:ring-blue-500"
            }`}
            {...form.getFieldProps("otp")}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, "").slice(0, 6);
              form.setFieldValue("otp", value);
            }}
          />
          {form.getFieldError("otp") && (
            <p className="text-xs text-red-400 mt-1">
              {form.getFieldError("otp")}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          variant="primary"
          disabled={loading || (form.values.otp as string).length < 6}
          className="w-full mt-6 mb-4"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Verifying...
            </span>
          ) : (
            "Verify Code"
          )}
        </Button>
      </Form>

      {/* Resend OTP Section */}
      <div className="mt-4 p-3 rounded-lg bg-white/5 border border-white/10">
        <p className="text-xs text-white/70 mb-3">Didn't receive the code?</p>
        <Button
          type="button"
          variant={canResend ? "secondary" : "disabled"}
          disabled={!canResend || otpLoading}
          onClick={handleResend}
          className="w-full"
        >
          {otpLoading ? (
            <span className="flex items-center gap-2">
              <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Sending...
            </span>
          ) : canResend ? (
            "Resend Code"
          ) : (
            `Resend in ${timer}s`
          )}
        </Button>
      </div>

      {/* Back Link */}
      <Link
        to="/signup"
        className="flex items-center justify-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition mt-4"
      >
        <ArrowLeft size={16} />
        Back to signup
      </Link>

      {/* Info Box */}
      <div className="mt-4 p-4 rounded-lg bg-white/5 border border-white/10">
        <p className="text-xs text-white/60">
          <strong>💡 Tip:</strong> Check your spam or promotions folder if you
          don't see the email within a few minutes.
        </p>
      </div>
    </>
  );
};

export default VerifyOtpForm;
