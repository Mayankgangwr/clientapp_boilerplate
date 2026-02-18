import { useEffect } from "react";
import { Form } from "@/components/Form";
import { useAuth } from "../hooks/useAuth";
import { useForm, fieldValidators } from "../hooks/useForm";
import { Checkbox, Input, Password } from "@/components/InputField";
import { Button } from "@/components/Button";
import GoogleIcon from "@/assets/google-logo.svg";
import AppleIcon from "@/assets/apple-logo-white.svg";
import { Link, useNavigate } from "react-router-dom";

export const LoginForm = () => {
  const { login, loading, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Initialize form with validation
  const form = useForm(
    {
      email: { initialValue: "", validate: fieldValidators.email },
      password: {
        initialValue: "",
        validate: fieldValidators.minLength(6, "Password"),
      },
      remember: { initialValue: false },
    },
    (values) => {
      login({
        email: values.email as string,
        password: values.password as string,
        remember: values.remember as boolean,
      });
    },
  );

  // Redirect on successful login
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, navigate]);

  return (
    <>
      {/* Form */}
      <Form onSubmit={form.handleSubmit} className="space-y-2">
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
            <p className="text-xs text-red-400 mt-1">
              {form.getFieldError("email")}
            </p>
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
          {form.getFieldError("password") && (
            <p className="text-xs text-red-400 mt-1">
              {form.getFieldError("password")}
            </p>
          )}
        </div>

        {/* Remember & Forgot */}
        <div className="flex items-center justify-between">
          <Checkbox
            checked={form.values.remember as boolean}
            onChange={(v) => form.setFieldValue("remember", !!v)}
            label={
              <span className="text-white/70 text-xs md:text-sm">
                Remember me
              </span>
            }
          />

          <Link
            to="/forgot-password"
            className="text-xs md:text-sm text-blue-400 hover:text-blue-300 underline transition"
          >
            Forgot password?
          </Link>
        </div>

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
              Logging in...
            </span>
          ) : (
            "Log in"
          )}
        </Button>
      </Form>

      {/* Divider */}
      <div className="flex items-center gap-4 my-4">
        <div className="flex-1 h-px bg-white/10" />
        <span className="text-white/40 text-sm">Or continue with</span>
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
        By signing in, you agree to our{" "}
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
