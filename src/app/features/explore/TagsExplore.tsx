import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import CollapseToggle from '../../components/CollapseToggle';
import { ButtonGroup } from '../../components/forms';
import CollapsibleSection from '../../components/CollapsibleSection';
import TagList from '../../components/TagList';
import { getParams, setParam } from '../../lib/qs';
import { TAG_KINDS, type TagKind } from '../../config/tagTaxonomy';
import { filterTags } from './tagFilters';
import { ALPHA_INDEX_GUTTER } from '../../components/AlphaIndex';

const FilterBar = styled.div`
  margin-bottom: var(--gap-size);
`;

const KIND_OPTIONS: Array<TagKind | 'all'> = ['all', ...TAG_KINDS];

interface TagsExploreProps {
  tags: string[];
}

export default function TagsExplore({ tags }: TagsExploreProps) {
  const params = getParams();
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState<TagKind | 'all'>('all');
  const filtersSet = !!(params.q || (params.kind && params.kind !== 'all'));

  useEffect(() => {
    if (params.q) {
      setQuery(decodeURIComponent(String(params.q)));
    }
    if (
      params.kind &&
      KIND_OPTIONS.includes(String(params.kind) as TagKind | 'all')
    ) {
      setKind(String(params.kind) as TagKind | 'all');
    }
  }, []);

  const filtered = filterTags(tags, query, kind);

  return (
    <>
      <FilterBar>
        <CollapsibleSection
          startExpanded={filtersSet}
          renderToggle={({ toggle, isExpanded, ariaControls }) => (
            <CollapseToggle
              isExpanded={isExpanded}
              onClick={toggle}
              ariaControls={ariaControls}
            >
              Filter
            </CollapseToggle>
          )}
        >
          <div className="card" style={{ marginRight: ALPHA_INDEX_GUTTER }}>
            <form
              className="grid-form"
              onSubmit={(event) => {
                event.preventDefault();
              }}
            >
              <label htmlFor="tag-search">Search</label>
              <input
                id="tag-search"
                className="text-input"
                type="search"
                name="q"
                value={query}
                placeholder="Filter tags"
                onChange={(e) => {
                  setQuery(e.target.value);
                  setParam('q', e.target.value);
                }}
              />
              <label>Kind</label>
              <ButtonGroup
                name="kind"
                value={kind}
                options={KIND_OPTIONS}
                onChange={(value) => {
                  setKind(value as TagKind | 'all');
                  setParam('kind', value);
                }}
              />
            </form>
          </div>
        </CollapsibleSection>
      </FilterBar>
      {!filtered.length ? (
        <p style={{ padding: '0 1em' }}>No tags matched your query</p>
      ) : (
        <TagList tags={filtered} />
      )}
    </>
  );
}
