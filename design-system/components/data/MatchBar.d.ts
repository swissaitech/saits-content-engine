import * as React from 'react';

export interface MatchBarProps {
  /** Score 0–100. Drives both fill width and color band. */
  value: number;
  /** Track width in px. @default 46 */
  w?: number;
}

/** Score meter with color thresholds (≥85 green, ≥70 amber, else muted). */
export function MatchBar(props: MatchBarProps): JSX.Element;
