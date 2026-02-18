// features/auth/pages/VerifyOtp.tsx

import { CardContent } from "@/components/Card";
import { FormError } from "@/components/Form/FormError";
import VerifyOtpForm from "../components/VerifyOtp";
import AuthHeader from "../components/AuthHeader";
import useAuth from "@/hooks/useAuth";

export const VerifyOtpPage = () => {
  const { error, email } = useAuth();
  return (
    <CardContent className="w-full text-white">
      {/* Header */}
      <AuthHeader
        title="Verify your email"
        subtitle={`We've sent a 6-digit code to ${email}`}
      />
      {/* Error Alert */}
      {error && (
        <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/50">
          <FormError message={error} />
        </div>
      )}
      <VerifyOtpForm />
    </CardContent>
  );
};
