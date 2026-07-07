import * as React from 'react';

export interface IconProps {
  /** Icon name from the LOIcons catalogue (e.g. "globe", "send", "chevron-right"). */
  name: string;
  /** Pixel size of the square glyph. Default 16. */
  size?: number;
  style?: React.CSSProperties;
  className?: string;
}

/**
 * LastOS line-icon. Requires lastos-icons.js on the page.
 */
export function Icon(props: IconProps): JSX.Element;
