import * as React from 'react';
export interface PullQuoteProps extends React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
  /** Optional uppercase attribution line. */
  attribution?: string;
}
/** Oversized green quotation mark + italic pull quote. */
export function PullQuote(props: PullQuoteProps): JSX.Element;
