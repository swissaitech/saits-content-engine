import * as React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement & HTMLTextAreaElement> {
  /** Mono uppercase label rendered above the field. */
  label?: string;
  /** Render a multiline <textarea> instead of an <input>. */
  textarea?: boolean;
}

/** Labelled text field; border becomes accent on focus. */
export function Input(props: InputProps): JSX.Element;
