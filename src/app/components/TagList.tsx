import React from 'react';
import { Link } from 'gatsby';
import AlphaIndex from './AlphaIndex';
import {
  groupByAlphaLetter,
  sectionIdForLetter,
  shouldUseAlphaIndex,
} from '../lib/alphaGroup';

const ID_PREFIX = 'alpha-tag';

interface TagListProps {
  tags: string[];
}

export default function TagList({ tags }: TagListProps) {
  if (!tags.length) {
    return null;
  }

  const sorted = [...tags].sort((a, b) =>
    a.localeCompare(b, undefined, { sensitivity: 'base' })
  );
  const groups = groupByAlphaLetter(sorted, (tag) => tag);
  const letters = groups.map((group) => group.letter);
  const useAlpha = shouldUseAlphaIndex(sorted.length, letters.length);

  if (!useAlpha) {
    return (
      <ul className="tag-list">
        {sorted.map((tag) => (
          <li key={tag}>
            <Link to={`/tags/${tag}`}>{tag}</Link>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="alpha-container stack">
      {groups.map(({ letter, items }) => (
        <section key={letter} id={sectionIdForLetter(ID_PREFIX, letter)}>
          <h2 className="letter-heading">{letter}</h2>
          <ul className="tag-list">
            {items.map((tag) => (
              <li key={tag}>
                <Link to={`/tags/${tag}`}>{tag}</Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <AlphaIndex letters={letters} idPrefix={ID_PREFIX} />
    </div>
  );
}
