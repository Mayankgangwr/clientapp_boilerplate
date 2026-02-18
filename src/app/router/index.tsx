import { createBrowserRouter } from "react-router-dom";

import { AppLayout, AuthLayout, DashboardLayout } from "@/app/layouts";
import { LoginPage, SignupPage } from "@/features/auth";
import { VerifyOtpPage } from "@/features/auth/pages/VerifyOtp";
import { ResetPasswordPage } from "@/features/auth/pages/ResetPassword";
import { ForgotPasswordPage } from "@/features/auth/pages/ForgotPassword";

import { ProtectedRoute } from "./ProtectedRoute";

export const router = createBrowserRouter([
  // 🌍 Public App Routes
  {
    element: <AppLayout />,
    children: [
      { index: true, element: <h1>Home Page</h1> },
    ],
  },

  // 🔐 Auth Routes
  {
    element: <AuthLayout />,
    children: [
      { path: "login", element: <LoginPage /> },
      { path: "signup", element: <SignupPage /> },
      { path: "verify-otp", element: <VerifyOtpPage /> },
      { path: "forgot-password", element: <ForgotPasswordPage /> },
      { path: "reset-password", element: <ResetPasswordPage /> },
    ],
  },

  // 🛡 Protected Routes
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          { path: "dashboard", element: <h1>Dashboard Page</h1> },
        ],
      },
    ],
  },
]);
