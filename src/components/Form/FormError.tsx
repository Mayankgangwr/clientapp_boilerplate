import type { FormErrorProps } from "./form.types";

export const FormError = ({ message }: FormErrorProps) => {
  if (!message) return null;
  return (
    <p className="text-red-500 text-sm">
      {message}
    </p>
  );
};
