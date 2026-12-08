import React from 'react';
import CollapseToggle from '../../components/CollapseToggle';
import CollapsibleSection from '../../components/CollapsibleSection';
import { ButtonGroup, Checkbox } from '../../components/forms';
import { InfoToggle } from './InfoToggle';
import type { SubstitutionMode } from '../../config/barSubstitutions';
import type { BarSettings } from '../../storage/settings';

const SUBSTITUTION_HELP: Record<SubstitutionMode, string> = {
  none: 'Only list drinks when you have the exact ingredients.',
  common:
    'Allow common bar substitutions, like bourbon for rye or brandy for cognac.',
  forgiving:
    'Allow loose substitutions, like Campari for Aperol or bourbon for Irish whiskey.',
};

interface BarSettingsPanelProps {
  settings: BarSettings;
  /** Open by default on first visit (empty bar). */
  startExpanded?: boolean;
  onChange: (partial: Partial<BarSettings>) => void;
}

export default function BarSettingsPanel({
  settings,
  startExpanded = false,
  onChange,
}: BarSettingsPanelProps) {
  return (
    <CollapsibleSection
      startExpanded={startExpanded}
      renderToggle={({ toggle, isExpanded, ariaControls }) => (
        <CollapseToggle
          isExpanded={isExpanded}
          onClick={toggle}
          ariaControls={ariaControls}
        >
          Settings
        </CollapseToggle>
      )}
    >
      <div className="card card--inset">
        <div className="stack">
          <div className="form-group">
            <InfoToggle label="Filtering" helpId="bar-filtering-help">
              When enabled, Sidecar will filter drinks to those you can make
              with the bottles selected below.
            </InfoToggle>
            <div className="stack" data-stack-gap="xs">
              <Checkbox
                id="bar-filter-drinks"
                checked={settings.filterDrinksByBar}
                onChange={(checked) => {
                  onChange({ filterDrinksByBar: checked });
                }}
                label="Filter Drinks to what I can make"
              />
              <Checkbox
                id="bar-filter-favorites"
                checked={settings.filterFavoritesByBar}
                onChange={(checked) => {
                  onChange({ filterFavoritesByBar: checked });
                }}
                label="Filter Favorites to what I can make"
              />
            </div>
          </div>
          <div className="form-group">
            <label>Substitutions</label>
            <ButtonGroup
              value={settings.substitutions}
              options={[
                ['none', 'None'],
                ['common', 'Common'],
                ['forgiving', 'Forgiving'],
              ]}
              onChange={(value) => {
                onChange({
                  substitutions: value as SubstitutionMode,
                });
              }}
            />
            <p className="form-help">
              {SUBSTITUTION_HELP[settings.substitutions]}
            </p>
          </div>
        </div>
      </div>
    </CollapsibleSection>
  );
}
