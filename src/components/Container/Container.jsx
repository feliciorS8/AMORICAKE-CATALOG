import React from 'react';
import styles from './Container.module.css';

/**
 * AMORI Container Component
 * BEM Hierarchy:
 * - Block: .amori-container
 * - Modifiers: .amori-container--fluid, .amori-container--narrow, .amori-container--no-padding
 */
export default function Container({
  children,
  fluid = false,
  narrow = false,
  noPadding = false,
  className = '',
  as: Component = 'div',
  ...props
}) {
  const blockClass = styles['amori-container'];
  const fluidClass = fluid ? styles['amori-container--fluid'] : '';
  const narrowClass = narrow ? styles['amori-container--narrow'] : '';
  const noPadClass = noPadding ? styles['amori-container--no-padding'] : '';

  const classes = [
    blockClass,
    fluidClass,
    narrowClass,
    noPadClass,
    className,
  ].filter(Boolean).join(' ');

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  );
}

