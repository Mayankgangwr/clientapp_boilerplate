import CardContent from "@/components/Card/CardContent";
import { SignupForm } from "../components/SignupForm";
import AuthHeader from "../components/AuthHeader";
import { useAuth } from "../hooks/useAuth";
import { FormError } from "@/components/Form";

export const SignupPage = () => {
  const { error } = useAuth();
  return (
    <CardContent className="w-full text-white">
      {/* Header */}
      <AuthHeader
        title="Create your account"
        subtitle="Join our learning community today"
        helperText="Already have an account?"
        linkText="Login"
        linkTo="/login"
      />

      {/* Error Alert */}
      {error && (
        <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/50">
          <FormError message={error} />
        </div>
      )}
      <SignupForm />
    </CardContent>
  );
};
