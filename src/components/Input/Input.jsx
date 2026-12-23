import React from 'react';
import styles from './Input.module.css';

/**
 * AMORI Input Component
 * BEM Hierarchy:
 * - Block: .amori-input
 * - Elements: .amori-input__label, .amori-input__wrapper, .amori-input__control,
 *             .amori-input__icon-left, .amori-input__icon-right,
 *             .amori-input__hint, .amori-input__error-msg
 * - Modifiers: .amori-input--error, .amori-input--rounded, .amori-input--disabled,
 *              .amori-input--sm, .amori-input--md, .amori-input--lg
 */
export default function Input({
  label,
  id,
  type = 'text',
  placeholder = '',
  value,
  onChange,
  error = '',
  hint = '',
  iconLeft = null,
  iconRight = null,
  rounded = false,
  size = 'md',
  disabled = false,
  required = false,
  className = '',
  ...props
}) {
  const blockClass = styles['amori-input'];
  const errorModifier = error ? styles['amori-input--error'] : '';
  const roundedModifier = rounded ? styles['amori-input--rounded'] : '';
  const disabledModifier = disabled ? styles['amori-input--disabled'] : '';
  const sizeModifier = styles[`amori-input--${size}`] || styles['amori-input--md'];

  const containerClasses = [
    blockClass,
    errorModifier,
    roundedModifier,
    disabledModifier,
    sizeModifier,
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={containerClasses}>
      {label && (
        <label htmlFor={id} className={styles['amori-input__label']}>
          {label}
          {required && <span className={styles['amori-input__required']}> *</span>}
        </label>
      )}

      <div className={styles['amori-input__wrapper']}>
        {iconLeft && (
          <span className={styles['amori-input__icon-left']}>{iconLeft}</span>
        )}

        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
          className={styles['amori-input__control']}
          {...props}
        />

        {iconRight && (
          <span className={styles['amori-input__icon-right']}>{iconRight}</span>
        )}
      </div>

      {error ? (
        <p className={styles['amori-input__error-msg']}>{error}</p>
      ) : hint ? (
        <p className={styles['amori-input__hint']}>{hint}</p>
      ) : null}
    </div>
  );
}

