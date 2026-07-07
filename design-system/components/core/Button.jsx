import React from 'react';
import { Icon } from './Icon.jsx';

/**
 * Button — the LastOS action button.
 * Kinds: primary (ink fill → forest on hover), secondary (outline), ghost (text).
 * Optional leading/trailing icon by LOIcons name.
 */
export function Button({ kind = 'secondary', icon, iconRight, children, ...rest }) {
  return (
    <button className={'btn ' + kind} {...rest}>
      {icon && <Icon name={icon} size={14} />}
      {children}
      {iconRight && <Icon name={iconRight} size={14} />}
    </button>
  );
}
