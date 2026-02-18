import { useState, useCallback } from "react";
import {
  validateEmail,
  validatePassword,
  validateName,
  validateOtp,
  getPasswordErrorMessage,
} from "../utils/validation";

/**
 * Field validator function type
 */
type FieldValidator = (value: string | boolean) => string | null;

/**
 * Form configuration
 */
interface FormConfig {
  [fieldName: string]: {
    initialValue: string | boolean;
    validate?: FieldValidator;
  };
}


/**
 * Generic form hook for managing form state, validation, and submission
 * @param config - Form field configuration with validators
 * @param onSubmit - Callback when form is submitted with valid data
 * @returns Form state, handlers, and utilities
 */
export const useForm = (
  config: FormConfig,
  onSubmit?: (values: Record<string, string | boolean>) => void | Promise<void>
) => {
  // Initialize form state
  const initialValues = Object.entries(config).reduce(
    (acc, [key, { initialValue }]) => {
      acc[key] = initialValue;
      return acc;
    },
    {} as Record<string, string | boolean>
  );

  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  /**
   * Validate a single field
   */
  const validateField = useCallback(
    (fieldName: string, value: string | boolean): string | null => {
      const fieldConfig = config[fieldName];
      if (!fieldConfig) return null;

      // Use custom validator if provided
      if (fieldConfig.validate) {
        return fieldConfig.validate(value);
      }

      // Default: just check if required
      if (typeof value === "string" && !value.trim()) {
        return "This field is required";
      }

      return null;
    },
    [config]
  );

  /**
   * Handle field value change
   */
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value, type } = e.target;
      const finalValue = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;

      setValues((prev) => ({ ...prev, [name]: finalValue }));

      // Validate on change if field was touched
      if (touched[name]) {
        const error = validateField(name, finalValue);
        setErrors((prev) => ({
          ...prev,
          [name]: error || "",
        }));
      }
    },
    [touched, validateField]
  );

  /**
   * Handle field blur
   */
  const handleBlur = useCallback(
    (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name } = e.target;

      setTouched((prev) => ({ ...prev, [name]: true }));

      const error = validateField(name, values[name]);
      setErrors((prev) => ({
        ...prev,
        [name]: error || "",
      }));
    },
    [values, validateField]
  );

  /**
   * Handle form submission
   */
  const handleSubmit = useCallback(
    (e?: React.FormEvent<HTMLFormElement>) => {
      e?.preventDefault();

      // Mark all fields as touched
      const newTouched = Object.keys(config).reduce(
        (acc, key) => {
          acc[key] = true;
          return acc;
        },
        {} as Record<string, boolean>
      );
      setTouched(newTouched);

      // Validate all fields
      const newErrors: Record<string, string> = {};
      Object.keys(config).forEach((fieldName) => {
        const error = validateField(fieldName, values[fieldName]);
        if (error) {
          newErrors[fieldName] = error;
        }
      });

      setErrors(newErrors);

      // Submit if no errors
      if (Object.keys(newErrors).length === 0 && onSubmit) {
        onSubmit(values);
      }

      return Object.keys(newErrors).length === 0;
    },
    [config, values, validateField, onSubmit]
  );

  /**
   * Reset form to initial state
   */
  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  /**
   * Set form values programmatically
   */
  const setFieldValue = useCallback(
    (fieldName: string, value: string | boolean) => {
      setValues((prev) => ({ ...prev, [fieldName]: value }));
    },
    []
  );

  /**
   * Set field error programmatically
   */
  const setFieldError = useCallback((fieldName: string, error: string) => {
    setErrors((prev) => ({ ...prev, [fieldName]: error }));
  }, []);

  /**
   * Get field props
   */
  const getFieldProps = useCallback(
    (fieldName: string) => {
      const value = values[fieldName];
      const isCheckbox = typeof value === "boolean";
      
      if (isCheckbox) {
        return {
          name: fieldName,
          checked: value,
          onChange: handleChange,
          onBlur: handleBlur,
          "aria-invalid": !!errors[fieldName],
        };
      }

      return {
        name: fieldName,
        value: value || "",
        onChange: handleChange,
        onBlur: handleBlur,
        "aria-invalid": !!errors[fieldName],
      };
    },
    [values, handleChange, handleBlur, errors]
  );

  /**
   * Check if form is valid
   */
  const isValid = Object.keys(config).every(
    (fieldName) => !errors[fieldName]
  );

  /**
   * Get field error (if touched)
   */
  const getFieldError = useCallback(
    (fieldName: string) => {
      return touched[fieldName] ? errors[fieldName] : null;
    },
    [touched, errors]
  );

  return {
    // State
    values,
    errors,
    touched,
    isValid,

    // Handlers
    handleChange,
    handleBlur,
    handleSubmit,

    // Utilities
    reset,
    setFieldValue,
    setFieldError,
    getFieldProps,
    getFieldError,
    validateField,
  };
};

/**
 * Helper validators for common field types
 */
export const fieldValidators = {
  /**
   * Email validator
   */
  email: ((value: string | boolean): string | null => {
    const strValue = String(value);
    if (!strValue) return "Email is required";
    if (!validateEmail(strValue)) return "Please enter a valid email address";
    return null;
  }) as (value: string | boolean) => string | null,

  /**
   * Password validator
   */
  password: ((value: string | boolean): string | null => {
    const strValue = String(value);
    if (!strValue) return "Password is required";
    const errors = validatePassword(strValue);
    if (Object.keys(errors).length > 0) {
      return getPasswordErrorMessage(errors);
    }
    return null;
  }) as (value: string | boolean) => string | null,

  /**
   * Confirm password validator
   */
  confirmPassword: (targetPassword: string) => ((value: string | boolean): string | null => {
    const strValue = String(value);
    if (!strValue) return "Password confirmation is required";
    if (strValue !== targetPassword) return "Passwords do not match";
    return null;
  }) as (value: string | boolean) => string | null,

  /**
   * Name validator
   */
  name: ((value: string | boolean): string | null => {
    const strValue = String(value);
    if (!strValue) return "Name is required";
    if (!validateName(strValue)) return "Name must be at least 2 characters";
    return null;
  }) as (value: string | boolean) => string | null,

  /**
   * OTP validator
   */
  otp: ((value: string | boolean): string | null => {
    const strValue = String(value);
    if (!strValue) return "OTP is required";
    if (!validateOtp(strValue)) return "OTP must be 6 digits";
    return null;
  }) as (value: string | boolean) => string | null,

  /**
   * Required field validator
   */
  required: (fieldLabel: string = "This field") => ((value: string | boolean): string | null => {
    const strValue = String(value).trim();
    if (!strValue || strValue === "false") return `${fieldLabel} is required`;
    return null;
  }) as (value: string | boolean) => string | null,

  /**
   * Min length validator
   */
  minLength: (min: number, fieldLabel: string = "This field") => ((value: string | boolean): string | null => {
    const strValue = String(value);
    if (!strValue) return `${fieldLabel} is required`;
    if (strValue.length < min) return `${fieldLabel} must be at least ${min} characters`;
    return null;
  }) as (value: string | boolean) => string | null,
};
