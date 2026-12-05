import * as React from 'react';
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** @default "green" */
  tone?: 'green' | 'tint' | 'ink' | 'outline';
  children?: React.ReactNode;
}
/** Small uppercase status/label chip. */
export function Badge(props: BadgeProps): JSX.Element;
