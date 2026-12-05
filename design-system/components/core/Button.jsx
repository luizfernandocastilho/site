import React from 'react';

const base = {
  fontFamily: 'var(--font-body)',
  textTransform: 'uppercase',
  letterSpacing: '0.06em',
  fontWeight: 700,
  border: '1px solid transparent',
  borderRadius: 'var(--radius-pill)',
  cursor: 'pointer',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  transition: 'background 150ms ease, color 150ms ease, border-color 150ms ease, filter 150ms ease',
  lineHeight: 1,
};
const sizes = {
  sm: { padding: '10px 18px', fontSize: '14px' },
  md: { padding: '12px 22px', fontSize: '16px' },
  lg: { padding: '15px 30px', fontSize: '19px' },
};
// Acento vivo (10%) só como preenchimento; o texto é bold. Em acentos de baixo
// contraste (laranja/magenta/vermelho) o branco só passa AA como "texto grande":
// use `primary` em md/lg para CTAs. `solidDark` usa o escuro do tema (sempre seguro).
const variants = {
  primary: { background: 'var(--color-accent)', color: 'var(--text-on-accent)' },
  secondary: {
    background: 'transparent',
    color: 'var(--color-accent-strong)',
    borderColor: 'var(--color-accent-strong)',
  },
  ghost: { background: 'transparent', color: 'var(--color-accent-strong)' },
  solidDark: { background: 'var(--color-accent-strong)', color: 'var(--text-on-strong)' },
};
const hovers = {
  primary: { filter: 'brightness(0.94)' },
  secondary: { background: 'var(--color-accent-tint)' },
  ghost: { background: 'var(--color-accent-tint)' },
  solidDark: { filter: 'brightness(1.1)' },
};

export function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  iconLeft,
  iconRight,
  children,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const s = {
    ...base,
    ...sizes[size],
    ...variants[variant],
    ...(hover && !disabled ? hovers[variant] : null),
    ...(disabled ? { opacity: 0.45, cursor: 'not-allowed' } : null),
    ...style,
  };
  return (
    <button
      type="button"
      style={s}
      disabled={disabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      {...rest}
    >
      {iconLeft}
      {children}
      {iconRight}
    </button>
  );
}
