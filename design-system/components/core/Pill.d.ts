import * as React from 'react';

export interface PillProps {
  /** Color tone. plain = neutral (no dot). @default "plain" */
  tone?: 'plain' | 'rust' | 'green' | 'amber';
  /** Render the label in mono (for IDs / codes). */
  mono?: boolean;
  children?: React.ReactNode;
}

/** Compact status / category badge with leading dot. */
export function Pill(props: PillProps): JSX.Element;
