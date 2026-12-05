import * as React from 'react';
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. @default "primary" */
  variant?: 'primary' | 'secondary' | 'ghost' | 'solidDark';
  /** @default "md" */
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  children?: React.ReactNode;
}
/**
 * Primary call-to-action. Pill, uppercase, vivid accent fill (per theme).
 * @startingPoint section="Core" subtitle="Uppercase editorial buttons" viewport="700x160"
 */
export function Button(props: ButtonProps): JSX.Element;
