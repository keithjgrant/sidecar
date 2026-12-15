import React, { useState, useEffect } from 'react';
import CollapseToggle from '../../components/CollapseToggle';
import { ButtonGroup } from '../../components/forms';
import CollapsibleSection from '../../components/CollapsibleSection';
import TagList from '../../components/TagList';
import { getParams, setParam } from '../../lib/qs';
import { TAG_KINDS, type TagKind } from '../../config/tagTaxonomy';
import { filterTags } from './tagFilters';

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
    <div className="stack">
      <div>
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
          <div className="card card--inset alpha-container">
            <form
              className="grid-form"
              onSubmit={(event) => {
                event.preventDefault();
              }}
            >
              <div className="form-group">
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
              </div>
              <div className="form-group">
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
              </div>
            </form>
          </div>
        </CollapsibleSection>
      </div>
      {!filtered.length ? (
        <p style={{ padding: '0 1em' }}>No tags matched your query</p>
      ) : (
        <TagList tags={filtered} />
      )}
    </div>
  );
}
