// features/auth/pages/LoginPage.tsx

import { CardContent } from "@/components/Card";
import { LoginForm } from "../components/LoginForm";
import AuthHeader from "../components/AuthHeader";
import { FormError } from "@/components/Form";
import useAuth from "@/hooks/useAuth";

export const LoginPage = () => {
  const { error } = useAuth();
  return (
    <CardContent className="w-full text-white">
      {/* Header */}
      <AuthHeader
        title="Welcome back"
        subtitle="Sign in to access your learning dashboard"
        helperText="Don't have an account?"
        linkText="Sign up"
        linkTo="/signup"
      />
      {/* Error Alert */}
      {error && (
        <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/50">
          <FormError message={error} />
        </div>
      )}
      <LoginForm />
    </CardContent>
  );
};
