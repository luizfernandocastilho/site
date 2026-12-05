import * as React from 'react';
export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  children?: React.ReactNode;
  /** Show a × affordance and call this when clicked. */
  onRemove?: () => void;
}
/** Removable pill for filters / keywords. The one rounded element in the system. */
export function Tag(props: TagProps): JSX.Element;
