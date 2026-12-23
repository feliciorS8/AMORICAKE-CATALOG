import React from 'react';
import styles from './Badge.module.css';

/**
 * AMORI Badge Component
 * BEM Hierarchy:
 * - Block: .amori-badge
 * - Elements: .amori-badge__dot, .amori-badge__text, .amori-badge__icon
 * - Modifiers: .amori-badge--[bestseller|trending|new|discount|category|subtle], .amori-badge--[sm|md]
 */
export default function Badge({
  children,
  variant = 'bestseller', // 'bestseller' | 'trending' | 'new' | 'discount' | 'category' | 'subtle'
  size = 'md',            // 'sm' | 'md'
  showDot = false,
  icon = null,
  className = '',
  ...props
}) {
  const blockClass = styles['amori-badge'];
  const variantClass = styles[`amori-badge--${variant}`] || styles['amori-badge--bestseller'];
  const sizeClass = styles[`amori-badge--${size}`] || styles['amori-badge--md'];

  const badgeClasses = [
    blockClass,
    variantClass,
    sizeClass,
    className,
  ].filter(Boolean).join(' ');

  return (
    <span className={badgeClasses} {...props}>
      {showDot && <span className={styles['amori-badge__dot']} aria-hidden="true" />}
      {icon && <span className={styles['amori-badge__icon']}>{icon}</span>}
      <span className={styles['amori-badge__text']}>{children}</span>
    </span>
  );
}

