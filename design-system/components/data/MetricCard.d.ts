import * as React from 'react';

export interface MetricCardProps {
  /** Small caption above the numeral. */
  label: string;
  /** The big display value (string or number). */
  value: React.ReactNode;
  /** Optional delta chip, e.g. "+12%". */
  delta?: string;
  /** "down" renders the delta red; otherwise green. */
  deltaTone?: 'up' | 'down';
  /** Corner icon (LOIcons name). */
  icon?: string;
}

/**
 * Single KPI card.
 *
 * @startingPoint section="Data" subtitle="KPI metric tile" viewport="700x150"
 */
export function MetricCard(props: MetricCardProps): JSX.Element;
