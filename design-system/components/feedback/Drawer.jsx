import React from 'react';

/**
 * Drawer — right-side slide-over panel with a dimmed backdrop.
 * Closes on Escape and backdrop click. Children mount only while open.
 */
export function Drawer({ open, onClose, children, width = 540 }) {
  React.useEffect(() => {
    const h = (e) => { if (e.key === 'Escape') onClose && onClose(); };
    if (open) window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [open, onClose]);
  return (
    <React.Fragment>
      <div
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0, background: 'rgba(var(--shadow-rgb), 0.34)',
          opacity: open ? 1 : 0, pointerEvents: open ? 'auto' : 'none',
          transition: 'opacity 200ms', zIndex: 900,
        }}
      />
      <aside
        style={{
          position: 'fixed', top: 0, right: 0, bottom: 0, width, maxWidth: '92vw',
          background: 'var(--app-bg)', borderLeft: '1px solid var(--border)',
          boxShadow: '-16px 0 48px rgba(var(--shadow-rgb), 0.18)',
          transform: open ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 240ms cubic-bezier(0.4,0,0.2,1)', zIndex: 901,
        }}
      >
        {open && children}
      </aside>
    </React.Fragment>
  );
}
