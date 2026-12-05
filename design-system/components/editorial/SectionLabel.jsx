import React from 'react';
export function SectionLabel({ children, rule = true, tone = 'green', style, ...rest }) {
  const color = tone === 'muted' ? 'var(--text-muted)' : 'var(--green-600)';
  return (
    <div
      style={{ display: 'inline-flex', flexDirection: 'column', gap: '8px', ...style }}
      {...rest}
    >
      <span
        style={{
          fontFamily: 'var(--font-display)',
          textTransform: 'uppercase',
          letterSpacing: '0.14em',
          fontSize: '13px',
          fontWeight: 600,
          color,
        }}
      >
        {children}
      </span>
      {rule && <span style={{ width: '40px', height: '2px', background: 'var(--green-500)' }} />}
    </div>
  );
}
