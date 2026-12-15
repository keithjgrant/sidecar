import React from 'react';
import BarCatalogGroup from './BarCatalogGroup';
import {
  BAR_CATALOG,
  type BarCatalogGroup as BarCatalogGroupType,
} from '../../config/barConfig';

interface BarInventoryProps {
  owned: Set<string>;
  onToggle: (tag: string, checked: boolean) => void;
  onSelectAll: () => void;
  onClearAll: () => void;
  onSelectGroup: (group: BarCatalogGroupType) => void;
  onClearGroup: (group: BarCatalogGroupType) => void;
}

export default function BarInventory({
  owned,
  onToggle,
  onSelectAll,
  onClearAll,
  onSelectGroup,
  onClearGroup,
}: BarInventoryProps) {
  return (
    <div className="card stack">
      <div className="bar-actions">
        <button type="button" onClick={onSelectAll}>
          Select all
        </button>
        <button type="button" onClick={onClearAll}>
          Clear all
        </button>
      </div>
      {BAR_CATALOG.map((group) => (
        <BarCatalogGroup
          key={group.id}
          group={group}
          owned={owned}
          onToggle={onToggle}
          onSelectGroup={onSelectGroup}
          onClearGroup={onClearGroup}
        />
      ))}
      <p>
        Common bar staples (ice, garnishes) and recipe-specific homemade syrups
        aren’t tracked and are assumed available.
      </p>
    </div>
  );
}
