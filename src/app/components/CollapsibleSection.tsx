import React, { useState, useRef, useCallback, useId } from 'react';

interface ToggleArgs {
  toggle: (e: React.MouseEvent) => void;
  isExpanded: boolean;
  ariaControls: string;
}

interface CollapsibleSectionProps {
  startExpanded?: boolean;
  renderToggle?: (args: ToggleArgs) => React.ReactNode;
  children: React.ReactNode;
}

export default function CollapsibleSection({
  startExpanded,
  renderToggle = () => {},
  children,
}: CollapsibleSectionProps) {
  const [isExpanded, setIsExpanded] = useState(!!startExpanded);
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();

  const toggle = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      const node = ref.current;
      if (!node) {
        return;
      }

      setIsExpanded(!isExpanded);
    },
    [isExpanded]
  );

  return (
    <div>
      {renderToggle({ toggle, isExpanded, ariaControls: id })}
      <div
        ref={ref}
        id={id}
        className="collapsible-drawer"
        aria-hidden={!isExpanded}
      >
        <div>{children}</div>
      </div>
    </div>
  );
}
