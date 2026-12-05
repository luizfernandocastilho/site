import React from 'react';
// Badges são texto pequeno; por isso o preenchimento padrão é o escuro do tema
// (--color-accent-strong), sempre AA. O acento vivo fica para réguas/botões.
const tones = {
  green: { background: 'var(--color-accent-strong)', color: 'var(--text-on-strong)' },
  tint: { background: 'var(--color-accent-tint)', color: 'var(--color-accent-strong)' },
  ink: { background: 'var(--color-accent-strong)', color: 'var(--text-on-strong)' },
  outline: {
    background: 'transparent',
    color: 'var(--text-body)',
    boxShadow: 'inset 0 0 0 1px var(--border-hair)',
  },
};
export function Badge({ tone = 'green', children, style, ...rest }) {
  return (
    <span
      style={{
        fontFamily: 'var(--font-body)',
        textTransform: 'uppercase',
        letterSpacing: '0.12em',
        fontSize: '11px',
        fontWeight: 700,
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
