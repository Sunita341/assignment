import React, { forwardRef, useId, useMemo, useState } from 'react'
import styles from './InputField.module.css'
import type { InputFieldProps } from './InputField.types'
import { cn } from '../../lib/cn'

export const InputField = forwardRef<HTMLInputElement, InputFieldProps>(function InputField (props, ref) {
  const {
    value,
    onChange,
    label,
    placeholder,
    helperText,
    errorMessage,
    disabled = false,
    invalid = false,
    variant = 'outlined',
    size = 'md',
    loading = false,
    clearable = false,
    passwordToggle = false,
    theme,
    id,
    name,
    inputProps
  } = props

  const autoId = useId()
  const inputId = id ?? autoId
  const [internalType, setInternalType] = useState(inputProps?.type ?? 'text')

  const showPasswordToggle = passwordToggle && (inputProps?.type === 'password' || internalType === 'password')

  const rootClass = cn(
    styles.wrapper,
    styles[variant],
    styles[size],
    invalid && styles.invalid,
    disabled && styles.disabled
  )

  const onClear = () => {
    if (disabled) return
    const event = { target: { value: '' } } as React.ChangeEvent<HTMLInputElement>
    onChange?.(event)
  }

  const togglePassword = () => {
    setInternalType((t) => (t === 'password' ? 'text' : 'password'))
  }

  // Build input props
  const nativeProps = useMemo(() => ({
    id: inputId,
    name,
    placeholder,
    disabled,
    className: styles.input,
    value,
    onChange,
    type: internalType,
    ...inputProps
  }), [inputId, name, placeholder, disabled, value, onChange, internalType, inputProps])

  // Optional theme override
  const themeAttr = theme ? { 'data-theme': theme } : {}

  return (
    <div className={rootClass} {...themeAttr}>
      {label && <label className={styles.label} htmlFor={inputId}>{label}</label>}

      <div className={styles.field}>
        <input ref={ref} {...nativeProps} />

        <div className={styles.controlRow} aria-hidden>
          {loading && <span className={styles.spinner} />}
          {clearable && !!value && !disabled && (
            <button
              type="button"
              className={styles.iconBtn}
              onClick={onClear}
              aria-label="Clear input"
              title="Clear"
            >✕</button>
          )}
          {showPasswordToggle && (
            <button
              type="button"
              className={styles.iconBtn}
              onClick={togglePassword}
              aria-label={internalType === 'password' ? 'Show password' : 'Hide password'}
              title={internalType === 'password' ? 'Show password' : 'Hide password'}
            >{internalType === 'password' ? '👁️' : '🙈'}</button>
          )}
        </div>
      </div>

      {invalid ? (
        <p className={styles.error} role="alert">{errorMessage}</p>
      ) : (
        helperText ? <p className={styles.helper}>{helperText}</p> : null
      )}
    </div>
  )
})
