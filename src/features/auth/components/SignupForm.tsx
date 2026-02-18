import { useState, useEffect } from "react";
import { Form } from "@/components/Form";
import { useAuth } from "../hooks/useAuth";
import { useForm, fieldValidators } from "../hooks/useForm";
import { Checkbox, Input, Password } from "@/components/InputField";
import { Button } from "@/components/Button";
import GoogleIcon from "@/assets/google-logo.svg";
import AppleIcon from "@/assets/apple-logo-white.svg";
import { useNavigate } from "react-router-dom";

export const SignupForm = () => {
  const { signup, loading, step } = useAuth();
  const navigate = useNavigate();
  const [passwordStrength, setPasswordStrength] = useState(0);

  // Initialize form with validation
  const form = useForm(
    {
      firstName: { initialValue: "", validate: fieldValidators.name },
      lastName: { initialValue: "", validate: fieldValidators.name },
      email: { initialValue: "", validate: fieldValidators.email },
      password: { initialValue: "", validate: fieldValidators.password },
      agree: { initialValue: false, validate: (v) => !(v as boolean) ? "You must agree to terms & conditions" : null },
    },
    (values) => {
      signup({
        name: `${values.firstName} ${values.lastName}`.trim(),
        email: values.email as string,
        password: values.password as string,
      });
    }
  );

  // Calculate password strength
  useEffect(() => {
    const pwd = form.values.password as string;
    let strength = 0;
    if (pwd.length >= 8) strength++;
    if (/[A-Z]/.test(pwd)) strength++;
    if (/[a-z]/.test(pwd)) strength++;
    if (/\d/.test(pwd)) strength++;
    if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(pwd)) strength++;
    setPasswordStrength(strength);
  }, [form.values.password]);

  // Redirect on successful signup to email verification
  useEffect(() => {
    if (step === "verify-email") {
      navigate("/verify-otp", { state: { email: form.values.email } });
    }
  }, [step, form.values.email, navigate]);

  const getPasswordStrengthColor = () => {
    if (passwordStrength === 0) return "bg-gray-400";
    if (passwordStrength < 2) return "bg-red-500";
    if (passwordStrength < 4) return "bg-yellow-500";
    return "bg-green-500";
  };

  return (
    <>
      {/* Form */}
      <Form onSubmit={form.handleSubmit} className="space-y-2">
        {/* Name Fields */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Input
              placeholder="First name"
              className={`transition ${
                form.touched.firstName && form.errors.firstName
                  ? "border-red-500 focus:ring-red-500/50"
                  : "focus:ring-blue-500"
              }`}
              {...form.getFieldProps("firstName")}
            />
            {form.getFieldError("firstName") && (
              <p className="text-xs text-red-400 mt-1">{form.getFieldError("firstName")}</p>
            )}
          </div>

          <div>
            <Input
              placeholder="Last name"
              className={`transition ${
                form.touched.lastName && form.errors.lastName
                  ? "border-red-500 focus:ring-red-500/50"
                  : "focus:ring-blue-500"
              }`}
              {...form.getFieldProps("lastName")}
            />
            {form.getFieldError("lastName") && (
              <p className="text-xs text-red-400 mt-1">{form.getFieldError("lastName")}</p>
            )}
          </div>
        </div>

        {/* Email Field */}
        <div>
          <Input
            type="email"
            placeholder="Email address"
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

        {/* Password Field */}
        <div>
          <div className="relative">
            <Password
              placeholder="Enter your password"
              className={`pr-10 transition ${
                form.touched.password && form.errors.password
                  ? "border-red-500 focus:ring-red-500/50"
                  : "focus:ring-blue-500"
              }`}
              {...form.getFieldProps("password")}
            />
          </div>

          {/* Password Strength Indicator */}
          {form.values.password && (
            <div className="mt-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs text-white/60">Strength:</span>
                <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all ${getPasswordStrengthColor()}`}
                    style={{ width: `${(passwordStrength / 5) * 100}%` }}
                  />
                </div>
              </div>
              <p className="text-xs text-white/50">
                {passwordStrength < 2
                  ? "Weak"
                  : passwordStrength < 4
                    ? "Good"
                    : "Strong"}
              </p>
            </div>
          )}

          {form.getFieldError("password") && (
            <p className="text-xs text-red-400 mt-2">{form.getFieldError("password")}</p>
          )}
        </div>

        {/* Terms & Conditions */}
        <div className="flex items-start gap-3 pt-0">
          <Checkbox
            checked={form.values.agree as boolean}
            onChange={(v) => form.setFieldValue("agree", !!v)}
            label={
              <span className="text-white/70 text-xs md:text-sm leading-relaxed">
                I agree to the{" "}
                <a href="#" className="underline hover:text-white transition">
                  Terms &amp; Conditions
                </a>{" "}
                and{" "}
                <a href="#" className="underline hover:text-white transition">
                  Privacy Policy
                </a>
              </span>
            }
          />
        </div>
        {form.getFieldError("agree") && (
          <p className="text-xs text-red-400">{form.getFieldError("agree")}</p>
        )}

        {/* Submit Button */}
        <Button
          type="submit"
          variant="primary"
          disabled={loading || !form.isValid}
          className="w-full mt-1"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Creating account...
            </span>
          ) : (
            "Create account"
          )}
        </Button>
      </Form>

      {/* Divider */}
      <div className="flex items-center gap-4 my-4">
        <div className="flex-1 h-px bg-white/10" />
        <span className="text-white/40 text-sm">Or register with</span>
        <div className="flex-1 h-px bg-white/10" />
      </div>

      {/* Social Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <Button
          variant="outline"
          className="w-full text-white/80 hover:text-white transition"
        >
          <div className="flex items-center justify-center gap-2">
            <img className="w-4 h-4" src={GoogleIcon} alt="Google" />
            <span className="text-sm">Google</span>
          </div>
        </Button>

        <Button
          variant="outline"
          className="w-full text-white/80 hover:text-white transition"
        >
          <div className="flex items-center justify-center gap-2">
            <img className="w-4 h-4" src={AppleIcon} alt="Apple" />
            <span className="text-sm">Apple</span>
          </div>
        </Button>
      </div>

      {/* Footer */}
      <p className="text-xs text-white/50 text-center mt-4">
        By creating an account, you agree to our{" "}
        <a href="#" className="underline hover:text-white/70 transition">
          Terms of Service
        </a>{" "}
        and{" "}
        <a href="#" className="underline hover:text-white/70 transition">
          Privacy Policy
        </a>
      </p>
    </>
  );
};
