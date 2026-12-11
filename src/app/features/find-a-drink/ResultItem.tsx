import React from 'react';
import { Link } from 'gatsby';
import { getGlassSvg } from '../../components/svg/glasses';
import IngredientList from '../../components/drink/IngredientList';
import type { DecideDrink } from './types';

interface ResultItemProps {
  drink: DecideDrink;
}

export default function ResultItem({ drink }: ResultItemProps) {
  const GlassSvg = getGlassSvg(drink.glass);

  return (
    <li>
      <Link to={drink.path} className="drink-preview">
        <div className="drink-preview__image">
          <GlassSvg />
        </div>
        <div className="drink-preview__body">
          <p className="drink-preview__title">{drink.title}</p>
          <IngredientList
            items={drink.ingredients}
            garnish={drink.garnish}
            suppressLinks
          />
        </div>
      </Link>
    </li>
  );
}
