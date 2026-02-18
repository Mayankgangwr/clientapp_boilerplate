// src/components/Button/Button.types.ts
import React from 'react'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'danger' | 'secondary' | 'disabled' | 'outline';
}
