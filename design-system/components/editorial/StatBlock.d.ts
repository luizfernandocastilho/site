import * as React from 'react';
export interface StatBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Uppercase kicker above the number. */
  label?: string;
  /** The big number / value, e.g. "USD 1,216.5M". */
  value?: React.ReactNode;
  /** Supporting sentence below. */
  caption?: string;
  /** @default "dark" — forest reversed panel; "light" — hairline card */
  variant?: 'dark' | 'light';
}
/**
 * Big-number call-out block, as used in the report's budget panels.
 * @startingPoint section="Editorial" subtitle="Big-number stat panel" viewport="700x220"
 */
export function StatBlock(props: StatBlockProps): JSX.Element;
