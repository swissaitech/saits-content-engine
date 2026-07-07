import * as React from 'react';

export interface DrawerProps {
  /** Whether the drawer is shown. */
  open: boolean;
  /** Called on Escape or backdrop click. */
  onClose?: () => void;
  children?: React.ReactNode;
  /** Panel width in px (capped at 92vw). @default 540 */
  width?: number;
}

/** Right-side slide-over panel with dimmed backdrop. */
export function Drawer(props: DrawerProps): JSX.Element;
