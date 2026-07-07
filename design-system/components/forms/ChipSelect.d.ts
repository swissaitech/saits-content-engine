import * as React from 'react';

export interface ChipSelectProps {
  /** Chip label. */
  label: string;
  /** Selected state. @default false */
  on?: boolean;
  onClick?: () => void;
  /** Icon (LOIcons name) shown when not selected. */
  icon?: string;
}

/** Pill multi-select chip; fills with accent + check when selected. */
export function ChipSelect(props: ChipSelectProps): JSX.Element;
