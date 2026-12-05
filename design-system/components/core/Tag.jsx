import React from 'react';
export function Tag({ children, onRemove, style, ...rest }) {
  return (
    <span
      style={{
        fontFamily: 'var(--font-body)',
        fontSize: '12.5px',
        color: 'var(--text-body)',
        background: 'var(--surface-fill)',
        border: '1px solid var(--border-hair)',
        borderRadius: 'var(--radius-pill)',
        padding: '5px 12px',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '7px',
        lineHeight: 1,
        ...style,
      }}
      {...rest}
    >
      {children}
      {onRemove && (
        <button
          onClick={onRemove}
          aria-label="remove"
          style={{
            border: 'none',
            background: 'none',
            cursor: 'pointer',
            color: 'var(--text-muted)',
            fontSize: '14px',
            lineHeight: 1,
            padding: 0,
          }}
        >
          ×
        </button>
      )}
    </span>
  );
}
