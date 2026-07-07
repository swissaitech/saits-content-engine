import React from 'react';

/**
 * Icon — renders a LastOS line-icon by name via the LOIcons library.
 * Requires lastos-icons.js to be loaded on the page (window.LOIcons).
 * 24×24 grid, 2px stroke, round caps; inherits `currentColor`.
 */
export function Icon({ name, size = 16, style, className }) {
  const svg = (typeof window !== 'undefined' && window.LOIcons) ? window.LOIcons.svg(name, size) : '';
  return (
    <span
      className={className}
      style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: size, height: size, ...style }}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
