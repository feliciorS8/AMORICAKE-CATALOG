import React from 'react';
import styles from './Button.module.css';

/**
 * AMORI Button Component
 * BEM Hierarchy:
 * - Block: .amori-btn
 * - Elements: .amori-btn__icon, .amori-btn__text, .amori-btn__spinner
 * - Modifiers: .amori-btn--[primary|secondary|outline|whatsapp|ghost], .amori-btn--[sm|md|lg], .amori-btn--full-width
 */
export default function Button({
  children,
  variant = 'primary', // 'primary' | 'secondary' | 'outline' | 'whatsapp' | 'ghost'
  size = 'md',         // 'sm' | 'md' | 'lg'
  icon = null,
  iconPosition = 'left',
  fullWidth = false,
  loading = false,
  disabled = false,
  onClick,
  type = 'button',
  href = null,
  target = '_blank',
  className = '',
  ...props
}) {
  // BEM class building
  const blockClass = styles['amori-btn'];
  const variantClass = styles[`amori-btn--${variant}`] || styles['amori-btn--primary'];
  const sizeClass = styles[`amori-btn--${size}`] || styles['amori-btn--md'];
  const fullWidthClass = fullWidth ? styles['amori-btn--full-width'] : '';
  const loadingClass = loading ? styles['amori-btn--loading'] : '';

  const buttonClasses = [
    blockClass,
    variantClass,
    sizeClass,
    fullWidthClass,
    loadingClass,
    className,
  ].filter(Boolean).join(' ');

  const content = (
    <>
      {loading && (
        <span className={styles['amori-btn__spinner']} aria-hidden="true" />
      )}

      {!loading && icon && iconPosition === 'left' && (
        <span className={styles['amori-btn__icon']}>{icon}</span>
      )}

      <span className={styles['amori-btn__text']}>{children}</span>

      {!loading && icon && iconPosition === 'right' && (
        <span className={styles['amori-btn__icon']}>{icon}</span>
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={buttonClasses}
        target={target}
        rel="noopener noreferrer"
        onClick={onClick}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={buttonClasses}
      disabled={disabled || loading}
      onClick={onClick}
      {...props}
    >
      {content}
    </button>
  );
}

