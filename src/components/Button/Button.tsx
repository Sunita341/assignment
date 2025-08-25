import React, { forwardRef } from 'react'
import type { ButtonProps } from './Button.types'
import styles from './Button.module.css'
import { cn } from '../../lib/cn'

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button ({
  label,
  onClick,
  disabled = false,
  variant = 'primary',
  size = 'md',
  loading = false,
  type = 'button'
}, ref) {
  const className = cn(styles.btn, styles[variant], styles[size], (disabled || loading) && styles.disabled)
  return (
    <button
      ref={ref}
      type={type}
      onClick={onClick}
      className={className}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
    >
      {loading && <span className={styles.spinner} aria-hidden />}
      {label}
    </button>
  )
})
