import * as React from 'react';

export interface DataTableColumn {
  /** Field key on each row (used when no renderCell). */
  key: string;
  /** Column header (mono uppercase). */
  label: string;
  align?: 'left' | 'center' | 'right';
  /** Render this column's cells in mono. */
  mono?: boolean;
  /** Flex grow units for the column width (e.g. 2 → "2fr"). */
  grow?: number;
  /** Fixed CSS width (e.g. "120px"); overrides grow. */
  width?: string;
}

export interface DataTableProps {
  cols: DataTableColumn[];
  rows: Record<string, any>[];
  /** Custom cell renderer; falls back to row[col.key]. */
  renderCell?: (row: Record<string, any>, col: DataTableColumn) => React.ReactNode;
}

/** Grid-driven data table with mono uppercase header. */
export function DataTable(props: DataTableProps): JSX.Element;
