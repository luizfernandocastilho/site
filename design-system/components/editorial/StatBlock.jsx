import React from 'react';
export function StatBlock({ label, value, caption, variant = 'dark', style, ...rest }) {
  const dark = variant === 'dark';
  return (
    <div
      style={{
        background: dark ? 'var(--green-700)' : 'var(--surface-card)',
        border: dark ? 'none' : '1px solid var(--line-200)',
        padding: '24px 26px',
        color: dark ? '#fff' : 'var(--text-body)',
        ...style,
      }}
      {...rest}
    >
      {label && (
        <div
          style={{
            fontFamily: 'var(--font-display)',
            textTransform: 'uppercase',
            letterSpacing: '0.14em',
            fontSize: '12px',
            color: dark ? 'var(--green-200)' : 'var(--green-600)',
          }}
        >
          {label}
        </div>
      )}
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 600,
          fontSize: '40px',
          lineHeight: 1,
          marginTop: '8px',
          color: dark ? '#fff' : 'var(--text-heading)',
        }}
      >
        {value}
      </div>
      {caption && (
        <div
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '13px',
            lineHeight: 1.5,
            marginTop: '10px',
            color: dark ? 'var(--green-100)' : 'var(--text-muted)',
          }}
        >
          {caption}
        </div>
      )}
    </div>
  );
}
