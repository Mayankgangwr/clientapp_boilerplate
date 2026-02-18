// components/form/form.types.ts

import type {
  InputHTMLAttributes,
  ReactNode,
} from "react";

/**
 * Generic form wrapper props
 * (library-agnostic)
 */
export interface FormProps {
  onSubmit: () => void;
  className?: string;
  children: ReactNode;
}

/**
 * Base props for all form inputs
 * Works with useState, RHF, Formik, etc.
 */
export interface FormInputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

/**
 * Submit button props
 */
export interface FormSubmitProps {
  label: string;
  loading?: boolean;
}

/**
 * Generic form-level error
 * (API errors, server errors, etc.)
 */
export interface FormErrorProps {
  message?: string | null;
}
