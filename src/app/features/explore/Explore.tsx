import React, { useState, useEffect } from 'react';
import { Link } from 'gatsby';
import styled from 'styled-components';
import CollapseToggle from '../../components/CollapseToggle';
import { ButtonGroup } from '../../components/forms';
import CollapsibleSection from '../../components/CollapsibleSection';
import DrinkList from '../../components/DrinkList';
import { getParams, setParam } from '../../lib/qs';
import { filterDrinks, type DrinkWithFamily } from './drinkFilters';
import { BASE_SPIRITS } from '../../config/tagTaxonomy';
import { ALPHA_INDEX_GUTTER } from '../../components/AlphaIndex';
import BarFilterNotice from '../my-bar/BarFilterNotice';
import {
  useBarFilteredDrinks,
  FILTER_DRINKS,
} from '../my-bar/useBarFilteredDrinks';

const Controls = styled.div`
  display: flex;

  & > *:not(:first-child) {
    margin-left: 0.6em;
  }
`;

interface ExploreProps {
  drinks: DrinkWithFamily[];
  imageMap: Record<string, unknown>;
}

export default function Explore({ drinks, imageMap }: ExploreProps) {
  const params = getParams();

  const [base, setBase] = useState('all');
  const [family, setFamily] = useState('all');
  const [query, setQuery] = useState('');
  const filtersSet = !!(params.base || params.family || params.q);
  const {
    drinks: barFiltered,
    isFiltering,
    isUnfilteredView,
  } = useBarFilteredDrinks(drinks, FILTER_DRINKS);

  useEffect(() => {
    if (params.base && params.base !== 'all') {
      setBase(String(params.base));
    }
    if (params.family && params.family !== 'all') {
      setFamily(decodeURIComponent(String(params.family)));
    }
    if (params.q) {
      setQuery(decodeURIComponent(String(params.q)));
    }
  }, []);

  const filtered = filterDrinks(barFiltered, base, family, query);
  return (
    <>
      <CollapsibleSection
        startExpanded={filtersSet}
        renderToggle={({ toggle, isExpanded, ariaControls }) => (
          <Controls>
            <CollapseToggle
              isExpanded={isExpanded}
              onClick={toggle}
              ariaControls={ariaControls}
            >
              Filter
            </CollapseToggle>
            <Link className="button" to="/find-a-drink">
              Help me decide
            </Link>
          </Controls>
        )}
      >
        <div
          className="card card--inset"
          style={{ marginRight: ALPHA_INDEX_GUTTER }}
        >
          <form
            className="grid-form"
            onSubmit={(event) => {
              event.preventDefault();
            }}
          >
            <div className="form-group">
              <label htmlFor="drink-search">Search</label>
              <input
                id="drink-search"
                className="text-input"
                type="search"
                name="q"
                value={query}
                placeholder="Filter by name"
                onChange={(e) => {
                  setQuery(e.target.value);
                  setParam('q', e.target.value);
                }}
              />
            </div>
            <div className="form-group">
              <label>Base Spirit</label>
              <ButtonGroup
                name="base"
                value={base}
                options={['all', ...BASE_SPIRITS]}
                onChange={(value) => {
                  setBase(value);
                  setParam('base', value);
                }}
              />
            </div>
            <div className="form-group">
              <label>Drink family</label>
              <ButtonGroup
                name="family"
                value={family}
                options={[
                  'all',
                  'sour',
                  'sidecar',
                  'old fashioned',
                  'martini',
                  'highball',
                  'flip',
                ]}
                onChange={(value) => {
                  setFamily(value);
                  setParam('family', value);
                }}
              />
            </div>
          </form>
        </div>
      </CollapsibleSection>
      <BarFilterNotice
        active={isFiltering}
        isUnfilteredView={isUnfilteredView}
      />
      <DrinkList drinks={filtered} imageMap={imageMap} />
    </>
  );
}
