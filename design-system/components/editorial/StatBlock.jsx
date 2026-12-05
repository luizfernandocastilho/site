import React from 'react';
export function StatBlock({ label, value, caption, variant = 'dark', style, ...rest }) {
  const dark = variant === 'dark';
  return (
    <div
      style={{
        background: dark ? 'var(--color-accent-strong)' : 'var(--surface-card)',
        border: dark ? 'none' : '1px solid var(--border-hair)',
        padding: '24px 26px',
        color: dark ? 'var(--text-on-strong)' : 'var(--text-body)',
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
            color: dark
              ? 'color-mix(in srgb, var(--text-on-strong) 72%, transparent)'
              : 'var(--text-muted)',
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
          color: dark ? 'var(--text-on-strong)' : 'var(--color-accent-strong)',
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
            color: dark
              ? 'color-mix(in srgb, var(--text-on-strong) 72%, transparent)'
              : 'var(--text-muted)',
          }}
        >
          {caption}
        </div>
      )}
    </div>
  );
}
