// src/components/Button/Button.tsx
import React from 'react'
import clsx from 'clsx'
import { type ButtonProps } from './Button.types'

const variantClasses = {
  primary: 'bg-indigo-600 text-white hover:bg-indigo-500',
  ghost: 'bg-transparent text-indigo-600 hover:bg-indigo-50',
  danger: 'bg-red-600 text-white hover:bg-red-500',
  secondary: 'bg-gray-600 text-white hover:bg-gray-500',
  disabled: 'bg-gray-300 text-gray-500 cursor-not-allowed',
  outline: 'border border-gray-200 text-gray-200 bg-transparent hover:bg-gray-700',

}
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', children, ...rest }, ref) => {
    return (
      <button
        ref={ref}
        className={clsx(
          'cursor-pointer min-w-18.5 min-h-8 h-8 md:h-9 lg:h-10 inline-flex justify-center items-center px-4 py-2 rounded-md text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2',
          variantClasses[variant],
          className
        )}
        {...rest}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button
