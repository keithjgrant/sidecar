import React from 'react';
import DrinkItem from './DrinkItem';
import AlphaIndex from '../AlphaIndex';
import { sortDrinks } from '../../lib/drinkSort';
import {
  groupByAlphaLetter,
  sectionIdForLetter,
  shouldUseAlphaIndex,
} from '../../lib/alphaGroup';
import type { Drink } from '../../types';
import type { DrinkItemProps } from './DrinkItem';

const ID_PREFIX = 'alpha-drink';

interface DrinkListProps {
  drinks: Drink[];
  imageMap: Record<string, unknown>;
  /** Alphabetical with alpha index (default), or newest-first flat list. */
  sortBy?: 'name' | 'date';
}

export default function DrinkList({
  drinks,
  imageMap,
  sortBy = 'name',
}: DrinkListProps) {
  const sorted = sortDrinks(drinks, sortBy);
  const groups =
    sortBy === 'name' ? groupByAlphaLetter(sorted, (drink) => drink.title) : [];
  const letters = groups.map((group) => group.letter);
  const useAlpha =
    sortBy === 'name' && shouldUseAlphaIndex(sorted.length, letters.length);

  const renderDrink = (drink: Drink) => {
    const slug = drink.path.replace(/^\/drinks\//, '');
    return (
      <DrinkItem
        key={drink.path}
        drink={drink}
        image={imageMap[slug] as DrinkItemProps['image']}
      />
    );
  };

  return (
    <>
      {!sorted.length ? (
        <div className="container">
          <p>No drinks matched your query</p>
        </div>
      ) : null}
      {useAlpha ? (
        <div className="stack alpha-container">
          {groups.map(({ letter, items }) => (
            <section key={letter} id={sectionIdForLetter(ID_PREFIX, letter)}>
              <h2 className="letter-heading">{letter}</h2>
              <ul className="drink-list">{items.map(renderDrink)}</ul>
            </section>
          ))}
          <AlphaIndex letters={letters} idPrefix={ID_PREFIX} />
        </div>
      ) : (
        <ul className="drink-list">{sorted.map(renderDrink)}</ul>
      )}
    </>
  );
}
