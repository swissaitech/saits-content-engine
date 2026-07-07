import * as React from 'react';

export interface FileChipProps {
  /** File name incl. extension, e.g. "Dokument_A.pdf". */
  name: string;
  /** Override the extension tag (else derived from name). PDF/XLSX/DOCX/DWG/IFC are color-coded. */
  kind?: string;
  /** Optional file size label, e.g. "2.4 MB". */
  size?: string;
  onClick?: () => void;
}

/** Downloadable file row with color-coded extension tag. */
export function FileChip(props: FileChipProps): JSX.Element;
