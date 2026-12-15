import React from 'react';
import BarCatalogItem from './BarCatalogItem';
import BarTagCheckbox from './BarTagCheckbox';
import type { BarCatalogGroup } from '../../config/barConfig';

interface BarGroupBodyProps {
  group: BarCatalogGroup;
  owned: Set<string>;
  onToggle: (tag: string, checked: boolean) => void;
}

export default function BarGroupBody({
  group,
  owned,
  onToggle,
}: BarGroupBodyProps) {
  const hasNesting = group.items.some((item) => item.children?.length);
  if (hasNesting) {
    return (
      <div className="bar-checkbox-columns">
        {group.items.map((item) => (
          <BarCatalogItem
            key={item.tag}
            item={item}
            owned={owned}
            onToggle={onToggle}
          />
        ))}
      </div>
    );
  }
  return (
    <div className="bar-checkbox-grid">
      {group.items.map((item) => (
        <BarTagCheckbox
          key={item.tag}
          tag={item.tag}
          checked={owned.has(item.tag)}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
}
