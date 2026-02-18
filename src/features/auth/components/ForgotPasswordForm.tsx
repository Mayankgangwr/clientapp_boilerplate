import { useState, useEffect } from "react";
import { Form, FormError } from "@/components/Form";
import { useAuth } from "../hooks/useAuth";
import { useForm, fieldValidators } from "../hooks/useForm";
import { CardContent } from "@/components/Card";
import { Input } from "@/components/InputField";
import { Button } from "@/components/Button";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import AuthHeader from "./AuthHeader";

export const ForgotPasswordForm = () => {
  const { forgotPassword, loading, error, step } = useAuth();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);

  // Initialize form with validation
  const form = useForm(
    {
      email: { initialValue: "", validate: fieldValidators.email },
    },
    (values) => {
      setSubmitted(true);
      forgotPassword({ email: values.email as string });
    }
  );

  // Redirect when OTP is sent
  useEffect(() => {
    if (step === "reset-password" && submitted) {
      navigate("/reset-password", { state: { email: form.values.email } });
    }
  }, [step, submitted, form.values.email, navigate]);

  return (
    <CardContent className="w-full text-white">
      {/* Header */}
      <AuthHeader
        title="Forgot password"
        subtitle="Enter your email address and we'll send you an OTP to reset your
          password"
      />
     
      {/* Error Alert */}
      {error && (
        <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/50">
          <FormError message={error} />
        </div>
      )}

      {/* Success Message */}
      {submitted && !error && (
        <div className="mb-4 p-3 rounded-lg bg-green-500/10 border border-green-500/50">
          <p className="text-green-400 text-sm">
            Check your email for the reset code
          </p>
        </div>
      )}

      {/* Form */}
      <Form onSubmit={form.handleSubmit} className="space-y-4">
        {/* Email Field */}
        <div>
          <label className="block text-xs md:text-sm text-white/70 mb-2 font-medium">
            Email Address
          </label>
          <Input
            type="email"
            placeholder="Enter your registered email"
            className={`transition ${
              form.touched.email && form.errors.email
                ? "border-red-500 focus:ring-red-500/50"
                : "focus:ring-blue-500"
            }`}
            {...form.getFieldProps("email")}
          />
          {form.getFieldError("email") && (
            <p className="text-xs text-red-400 mt-1">{form.getFieldError("email")}</p>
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
              Sending recovery code...
            </span>
          ) : (
            "Send Recovery Code"
          )}
        </Button>
      </Form>

      {/* Back to Login Link */}
      <Link
        to="/login"
        className="flex items-center justify-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition mt-6"
      >
        <ArrowLeft size={16} />
        Back to login
      </Link>

      {/* Info Box */}
      <div className="mt-6 p-4 rounded-lg bg-white/5 border border-white/10">
        <p className="text-xs text-white/60">
          <strong>💡 Tip:</strong> Check your spam or promotions folder if you
          don't see the email within a few minutes.
        </p>
      </div>
    </CardContent>
  );
};
