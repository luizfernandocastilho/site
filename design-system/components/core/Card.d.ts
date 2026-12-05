import * as React from 'react';
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Uppercase green kicker above the title. */
  label?: string;
  title?: string;
  /** Background image URL for the top media band. */
  image?: string;
  /** Green 4px top rule accent. @default true */
  topRule?: boolean;
  children?: React.ReactNode;
}
/**
 * Editorial content card — square corners, hairline border, green top-rule.
 * @startingPoint section="Core" subtitle="Report content card" viewport="700x300"
 */
export function Card(props: CardProps): JSX.Element;
