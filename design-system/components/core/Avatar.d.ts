import * as React from 'react';

export interface AvatarProps {
  /** Full name; initials are derived from it if `initials` is not given. */
  name?: string;
  /** Explicit initials (overrides `name`). */
  initials?: string;
  /** Diameter in px. @default 30 */
  size?: number;
}

/** Round monogram avatar (ink fill, paper text). */
export function Avatar(props: AvatarProps): JSX.Element;
