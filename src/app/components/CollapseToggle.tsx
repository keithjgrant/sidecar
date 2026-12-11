import React from 'react';

type CollapseToggleProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  'type'
> & {
  isExpanded: boolean;
  ariaControls?: string;
};

/** Orange `.button` control with a right chevron that rotates down when open. */
export default function CollapseToggle({
  isExpanded,
  children,
  className,
  ariaControls,
  ...rest
}: CollapseToggleProps) {
  return (
    <button
      type="button"
      aria-expanded={isExpanded}
      aria-controls={ariaControls}
      className={['button', 'button--toggle', className]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {children}
    </button>
  );
}
