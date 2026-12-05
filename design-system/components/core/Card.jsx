import React from 'react';
export function Card({ label, title, children, image, topRule = true, style, ...rest }) {
  return (
    <div
      style={{
        background: 'var(--surface-card)',
        border: '1px solid var(--line-200)',
        borderTop: topRule ? '4px solid var(--green-500)' : '1px solid var(--line-200)',
        borderRadius: 'var(--radius-none)',
        overflow: 'hidden',
        ...style,
      }}
      {...rest}
    >
      {image && (
        <div
          style={{
            height: '150px',
            background: 'var(--paper-100)',
            backgroundImage: image ? `url(${image})` : 'none',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      )}
      <div style={{ padding: '20px 22px' }}>
        {label && (
          <div
            style={{
              fontFamily: 'var(--font-display)',
              textTransform: 'uppercase',
              letterSpacing: '0.14em',
              fontSize: '12px',
              color: 'var(--green-600)',
              marginBottom: '8px',
            }}
          >
            {label}
          </div>
        )}
        {title && (
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontSize: '19px',
              color: 'var(--text-heading)',
              lineHeight: 1.15,
              marginBottom: '8px',
            }}
          >
            {title}
          </div>
        )}
        {children && (
          <div
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '14.5px',
              lineHeight: 1.55,
              color: 'var(--text-body)',
            }}
          >
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
