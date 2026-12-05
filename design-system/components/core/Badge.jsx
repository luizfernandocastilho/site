import React from 'react';
const tones = {
  green: { background: 'var(--green-600)', color: '#fff' },
  tint: { background: 'var(--green-100)', color: 'var(--green-800)' },
  ink: { background: 'var(--ink-900)', color: '#fff' },
  outline: {
    background: 'transparent',
    color: 'var(--ink-700)',
    boxShadow: 'inset 0 0 0 1px var(--line-200)',
  },
};
export function Badge({ tone = 'green', children, style, ...rest }) {
  return (
    <span
      style={{
        fontFamily: 'var(--font-display)',
        textTransform: 'uppercase',
        letterSpacing: '0.12em',
        fontSize: '11px',
        fontWeight: 600,
        padding: '5px 10px',
        borderRadius: 'var(--radius-sm)',
        display: 'inline-block',
        lineHeight: 1,
        ...tones[tone],
        ...style,
      }}
      {...rest}
    >
      {children}
    </span>
  );
}
