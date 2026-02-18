import type { FormInputProps } from "./form.types";

export const FormInput = ({ label, error, ...props }: FormInputProps) => (
  <div className="flex flex-col space-y-1">
    <label className="text-sm font-medium">
      {label}
    </label>

    <input
      {...props}
      className={`border px-3 py-2 rounded focus:outline-none focus:ring ${
        error ? "border-red-500" : ""
      }`}
    />

    {error && (
      <span className="text-red-500 text-xs">
        {error}
      </span>
    )}
  </div>
);
