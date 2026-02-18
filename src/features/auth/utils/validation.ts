// features/auth/utils/validation.ts

import type { PasswordValidationError } from "../types";

/**
 * Email validation pattern
 */
export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validate email format
 */
export const validateEmail = (email: string): boolean => {
  return emailRegex.test(email);
};

/**
 * Validate password strength
 * Requirements: min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char
 */
export const validatePassword = (password: string): PasswordValidationError => {
  const errors: PasswordValidationError = {};

  if (password.length < 8) {
    errors.minLength = true;
  }
  if (!/[A-Z]/.test(password)) {
    errors.hasUpperCase = true;
  }
  if (!/[a-z]/.test(password)) {
    errors.hasLowerCase = true;
  }
  if (!/\d/.test(password)) {
    errors.hasNumber = true;
  }
  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    errors.hasSpecialChar = true;
  }

  return errors;
};

/**
 * Check if password is valid
 */
export const isPasswordValid = (password: string): boolean => {
  const errors = validatePassword(password);
  return Object.keys(errors).length === 0;
};

/**
 * Get password validation error message
 */
export const getPasswordErrorMessage = (errors: PasswordValidationError): string => {
  const messages: string[] = [];

  if (errors.minLength) messages.push("at least 8 characters");
  if (errors.hasUpperCase) messages.push("one uppercase letter");
  if (errors.hasLowerCase) messages.push("one lowercase letter");
  if (errors.hasNumber) messages.push("one number");
  if (errors.hasSpecialChar) messages.push("one special character");

  if (messages.length === 0) return "";

  return `Password must contain ${messages.join(", ")}`;
};

/**
 * Validate name field
 */
export const validateName = (name: string): boolean => {
  return name.trim().length >= 2;
};

/**
 * Validate OTP (6 digits)
 */
export const validateOtp = (otp: string): boolean => {
  return /^\d{6}$/.test(otp);
};

/**
 * Get field error message
 */
export const getFieldError = (
  _field: string,
  value: string,
  fieldType: "email" | "password" | "name" | "otp"
): string | null => {
  if (!value) {
    return `This field is required`;
  }

  switch (fieldType) {
    case "email":
      if (!validateEmail(value)) {
        return "Please enter a valid email address";
      }
      break;

    case "password":
      const passwordErrors = validatePassword(value);
      if (Object.keys(passwordErrors).length > 0) {
        return getPasswordErrorMessage(passwordErrors);
      }
      break;

    case "name":
      if (!validateName(value)) {
        return "Name must be at least 2 characters";
      }
      break;

    case "otp":
      if (!validateOtp(value)) {
        return "OTP must be 6 digits";
      }
      break;
  }

  return null;
};
