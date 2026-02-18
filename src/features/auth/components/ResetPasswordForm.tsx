import { useState, useEffect } from "react";
import { Form, FormError } from "@/components/Form";
import { useAuth } from "../hooks/useAuth";
import { useForm, fieldValidators } from "../hooks/useForm";
import { CardContent } from "@/components/Card";
import { Input, Password } from "@/components/InputField";
import { Button } from "@/components/Button";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import AuthHeader from "./AuthHeader";

export const ResetPasswordForm = () => {
  const { resetPassword, loading, error } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const email = (location.state?.email as string) || "";
  const [success, setSuccess] = useState(false);

  // Initialize form with validation
  const form = useForm(
    {
      otp: { initialValue: "", validate: fieldValidators.otp },
      password: { initialValue: "", validate: fieldValidators.password },
      confirmPassword: { 
        initialValue: "", 
        validate: (value: string | boolean) => {
          const strValue = String(value);
          if (!strValue) return "Password confirmation is required";
          if (strValue !== String(form.values.password)) return "Passwords do not match";
          return null;
        }
      },
    },
    (values) => {
      resetPassword({
        email,
        otp: values.otp as string,
        newPassword: values.password as string,
      });
    }
  );

  // Validate for success
  useEffect(() => {
    if (!error && !loading && form.values.otp && form.values.password && !success) {
      // Check if passwords match was successful
      const timer = setTimeout(() => {
        if (form.isValid) {
          setSuccess(true);
          const timeout = setTimeout(() => {
            navigate("/login");
          }, 2000);
          return () => clearTimeout(timeout);
        }
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [error, loading, form.values.otp, form.values.password, form.isValid, success, navigate]);


  if (!email) {
    return (
      <CardContent className="w-full text-white text-center">
        <p className="text-red-400 mb-4">
          Please request a password reset first
        </p>
        <Link to="/forgot-password">
          <Button variant="primary" className="w-full">
            Go to Reset Page
          </Button>
        </Link>
      </CardContent>
    );
  }

  if (success) {
    return (
      <CardContent className="w-full text-white text-center">
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center">
            <Check size={32} className="text-green-400" />
          </div>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold mb-2">Password Reset!</h2>
        <p className="text-white/60 mb-6">
          Your password has been successfully reset. Redirecting to login...
        </p>
      </CardContent>
    );
  }

  return (
    <CardContent className="w-full text-white">
      {/* Header */}
      <AuthHeader
        title="Create new password"
        subtitle={`We've sent a recovery code to ${email}`}
      />
      {/* Error Alert */}
      {error && (
        <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/50">
          <FormError message={error} />
        </div>
      )}

      {/* Form */}
      <Form onSubmit={form.handleSubmit} className="space-y-4">
        {/* OTP Field */}
        <div>
          <label className="block text-xs md:text-sm text-white/70 mb-2 font-medium">
            Recovery Code
          </label>
          <Input
            placeholder="Enter 6-digit code"
            maxLength={6}
            className={`text-center tracking-widest transition ${
              form.touched.otp && form.errors.otp
                ? "border-red-500 focus:ring-red-500/50"
                : "focus:ring-blue-500"
            }`}
            {...form.getFieldProps("otp")}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, "").slice(0, 6);
              form.setFieldValue("otp", value);
              if (form.touched.otp) {
                form.validateField("otp", value);
              }
            }}
          />
          {form.getFieldError("otp") && (
            <p className="text-xs text-red-400 mt-1">{form.getFieldError("otp")}</p>
          )}
        </div>

        {/* Password Field */}
        <div>
          <label className="block text-xs md:text-sm text-white/70 mb-2 font-medium">
            New Password
          </label>
          <div className="relative">
            <Password
              placeholder="Enter new password"
              className={`transition ${
                form.touched.password && form.errors.password
                  ? "border-red-500 focus:ring-red-500/50"
                  : "focus:ring-blue-500"
              }`}
              {...form.getFieldProps("password")}
            />
          </div>
          {form.getFieldError("password") && (
            <p className="text-xs text-red-400 mt-1">{form.getFieldError("password")}</p>
          )}
        </div>

        {/* Confirm Password Field */}
        <div>
          <label className="block text-xs md:text-sm text-white/70 mb-2 font-medium">
            Confirm Password
          </label>
          <div className="relative">
            <Password
              placeholder="Confirm your password"
              className={`transition ${
                form.touched.confirmPassword && form.errors.confirmPassword
                  ? "border-red-500 focus:ring-red-500/50"
                  : "focus:ring-blue-500"
              }`}
              {...form.getFieldProps("confirmPassword")}
            />
          </div>
          {form.getFieldError("confirmPassword") && (
            <p className="text-xs text-red-400 mt-1">
              {form.getFieldError("confirmPassword")}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          variant="primary"
          disabled={loading || !form.isValid}
          className="w-full mt-6 mb-4"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Resetting password...
            </span>
          ) : (
            "Reset Password"
          )}
        </Button>
      </Form>

      {/* Back Link */}
      <Link
        to="/forgot-password"
        className="flex items-center justify-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition mt-6"
      >
        <ArrowLeft size={16} />
        Back to forgot password
      </Link>

      {/* Info Box */}
      <div className="mt-6 p-4 rounded-lg bg-white/5 border border-white/10">
        <p className="text-xs text-white/60">
          <strong>💡 Tip:</strong> Your new password must be strong and
          different from your previous password.
        </p>
      </div>
    </CardContent>
  );
};
