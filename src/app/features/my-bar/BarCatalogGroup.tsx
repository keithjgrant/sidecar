import React from 'react';
import styled, { css } from 'styled-components';
import CollapsibleSection from '../../components/CollapsibleSection';
import BarGroupBody from './BarGroupBody';
import type { BarCatalogGroup as BarCatalogGroupType } from '../../config/barConfig';
import { countOwnedInGroup, getGroupTags } from './myBarUtils';
import { Checkbox } from '../../components/forms';

const SectionToggle = styled.button<{ $isExpanded: boolean }>`
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
  flex: 1 1 auto;
  min-width: 12rem;
  margin: 0;
  padding: 0.35rem 0;
  border: 0;
  background: transparent;
  color: var(--gray-8);
  text-align: left;
  cursor: pointer;

  &:hover {
    color: var(--white);
  }
`;

const SectionTitle = styled.span<{ $isExpanded: boolean }>`
  position: relative;
  padding-right: 1.3em;
  font-size: 1.1rem;
  font-weight: var(--font-weight-bold, 600);

  &::after {
    content: '';
    position: absolute;
    top: 0.45em;
    right: 0;
    border: 0.35em solid transparent;
    border-left-color: currentColor;
    transform-origin: 0.2em center;
    transition: transform 0.2s var(--ease-out-cubic, ease);
  }

  ${(props) =>
    props.$isExpanded &&
    css`
      &::after {
        transform: rotate(90deg);
      }
    `}
`;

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
          <SectionToggle
            type="button"
            onClick={toggle}
            $isExpanded={isExpanded}
            aria-expanded={isExpanded}
            aria-controls={ariaControls}
          >
            <SectionTitle $isExpanded={isExpanded}>{group.label}</SectionTitle>
          </SectionToggle>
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
