import React from 'react'

export interface InputFieldProps {
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  label?: string
  placeholder?: string
  helperText?: string
  errorMessage?: string
  disabled?: boolean
  invalid?: boolean
  variant?: 'filled' | 'outlined' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  /** Additional state from requirements */
  loading?: boolean
  /** Optional features */
  clearable?: boolean
  /** If inputProps.type is 'password', shows toggle when true */
  passwordToggle?: boolean
  /** Theme hint if you want to override page theme */
  theme?: 'light' | 'dark'
  id?: string
  name?: string
  /** Pass any native input props here (e.g., type, autoComplete) */
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>
}
