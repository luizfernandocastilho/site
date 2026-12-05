import React from 'react';
export function PullQuote({ children, attribution, style, ...rest }) {
  return (
    <figure style={{ margin: 0, ...style }} {...rest}>
      <div
        aria-hidden="true"
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: '56px',
          lineHeight: 0.7,
          color: 'var(--color-accent-strong)',
          marginBottom: '10px',
        }}
      >
        &ldquo;
      </div>
      <blockquote
        style={{
          margin: 0,
          fontFamily: 'var(--font-body)',
          fontStyle: 'italic',
          fontSize: '22px',
          lineHeight: 1.4,
          color: 'var(--text-heading)',
        }}
      >
        {children}
      </blockquote>
      {attribution && (
        <figcaption
          style={{
            fontFamily: 'var(--font-display)',
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
            fontSize: '12px',
            color: 'var(--text-muted)',
            marginTop: '14px',
          }}
        >
          {attribution}
        </figcaption>
      )}
    </figure>
  );
}
