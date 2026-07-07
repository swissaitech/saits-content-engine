import * as React from 'react';

export interface ToggleProps {
  /** On/off state (controlled). @default false */
  on?: boolean;
  /** Receives the next boolean state. */
  onChange?: (next: boolean) => void;
  /** Raw click handler (alternative to onChange). */
  onClick?: () => void;
  disabled?: boolean;
}

/** On/off switch — green track when on. */
export function Toggle(props: ToggleProps): JSX.Element;
