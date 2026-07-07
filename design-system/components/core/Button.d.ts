import * as React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Visual weight.
   * - primary: solid ink fill, becomes forest/sky accent on hover (main action)
   * - secondary: outline (default)
   * - ghost: text only
   * @default "secondary"
   */
  kind?: 'primary' | 'secondary' | 'ghost';
  /** Leading icon (LOIcons name). */
  icon?: string;
  /** Trailing icon (LOIcons name). */
  iconRight?: string;
  children?: React.ReactNode;
}

/**
 * The LastOS action button.
 *
 * @startingPoint section="Core" subtitle="Primary / secondary / ghost actions" viewport="700x150"
 */
export function Button(props: ButtonProps): JSX.Element;
