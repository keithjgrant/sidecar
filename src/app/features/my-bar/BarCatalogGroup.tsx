import React from 'react';
import CollapsibleSection from '../../components/CollapsibleSection';
import BarGroupBody from './BarGroupBody';
import type { BarCatalogGroup as BarCatalogGroupType } from '../../config/barConfig';
import { countOwnedInGroup, getGroupTags } from './myBarUtils';
import { Checkbox } from '../../components/forms';

interface BarCatalogGroupProps {
  group: BarCatalogGroupType;
  owned: Set<string>;
  onToggle: (tag: string, checked: boolean) => void;
  onSelectGroup: (group: BarCatalogGroupType) => void;
  onClearGroup: (group: BarCatalogGroupType) => void;
}

export default function BarCatalogGroup({
  group,
  owned,
  onToggle,
  onSelectGroup,
  onClearGroup,
}: BarCatalogGroupProps) {
  const selectedCount = countOwnedInGroup(group, owned);
  const totalCount = getGroupTags(group).length;

  return (
    <CollapsibleSection
      startExpanded={false}
      renderToggle={({ toggle, isExpanded, ariaControls }) => (
        <div className="split">
          <button
            className="bar-section-toggle"
            type="button"
            onClick={toggle}
            aria-expanded={isExpanded}
            aria-controls={ariaControls}
          >
            {group.label}
          </button>
          <div>
            <Checkbox
              checked={selectedCount === totalCount}
              indeterminate={selectedCount > 0 && selectedCount < totalCount}
              alignRight
              onChange={(checked) => {
                if (checked) {
                  onSelectGroup(group);
                } else {
                  onClearGroup(group);
                }
              }}
              label={
                <span className="text-small">
                  {selectedCount}/{totalCount}
                </span>
              }
            />
          </div>
        </div>
      )}
    >
      <BarGroupBody group={group} owned={owned} onToggle={onToggle} />
    </CollapsibleSection>
  );
}
