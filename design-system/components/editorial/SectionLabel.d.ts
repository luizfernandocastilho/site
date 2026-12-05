import * as React from 'react';
export interface SectionLabelProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  /** Show the 2px green rule below. @default true */
  rule?: boolean;
  /** @default "green" */
  tone?: 'green' | 'muted';
}
/** Uppercase green kicker + 2px rule — the recurring heading motif. */
export function SectionLabel(props: SectionLabelProps): JSX.Element;
