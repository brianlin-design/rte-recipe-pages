'use client';

import styles from './IconButton.module.css';

interface IconButtonProps {
  direction: 'left' | 'right';
  onClick?: () => void;
  disabled?: boolean;
}

export default function IconButton({ direction, onClick, disabled }: IconButtonProps) {
  return (
    <button
      className={`${styles.iconButton} ${disabled ? styles.disabled : ''}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={`Scroll ${direction}`}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {direction === 'left' ? (
          <polyline points="10,2 4,8 10,14" />
        ) : (
          <polyline points="6,2 12,8 6,14" />
        )}
      </svg>
    </button>
  );
}
