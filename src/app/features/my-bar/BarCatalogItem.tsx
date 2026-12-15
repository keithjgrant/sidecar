import React from 'react';
import BarTagCheckbox from './BarTagCheckbox';
import type { BarCatalogItem as BarCatalogItemType } from '../../config/barConfig';

interface BarCatalogItemProps {
  item: BarCatalogItemType;
  owned: Set<string>;
  onToggle: (tag: string, checked: boolean) => void;
}

export default function BarCatalogItem({
  item,
  owned,
  onToggle,
}: BarCatalogItemProps) {
  return (
    <div className="bar-spirit-family stack" data-stack-gap="xs">
      <BarTagCheckbox
        tag={item.tag}
        checked={owned.has(item.tag)}
        onToggle={onToggle}
      />
      {item.children?.length ? (
        <div
          className="bar-spirit-family bar-spirit-family__nested stack"
          data-stack-gap="xs"
        >
          {item.children.map((child) => (
            <BarTagCheckbox
              key={child}
              tag={child}
              checked={owned.has(child)}
              onToggle={onToggle}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
