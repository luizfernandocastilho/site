import React from 'react';

const base = {
  fontFamily: 'var(--font-display)',
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  fontWeight: 600,
  border: '1px solid transparent',
  borderRadius: 'var(--radius-sm)',
  cursor: 'pointer',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  transition: 'background 150ms ease, color 150ms ease, border-color 150ms ease',
  lineHeight: 1,
};
const sizes = {
  sm: { padding: '8px 14px', fontSize: '12px' },
  md: { padding: '12px 20px', fontSize: '13px' },
  lg: { padding: '15px 28px', fontSize: '15px' },
};
const variants = {
  primary: { background: 'var(--green-500)', color: '#fff' },
  secondary: {
    background: 'transparent',
    color: 'var(--green-700)',
    borderColor: 'var(--green-700)',
  },
  ghost: { background: 'transparent', color: 'var(--green-700)' },
  solidDark: { background: 'var(--green-700)', color: '#fff' },
};
const hovers = {
  primary: { background: 'var(--green-600)' },
  secondary: { background: 'var(--green-100)' },
  ghost: { background: 'var(--green-100)' },
  solidDark: { background: 'var(--green-800)' },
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
