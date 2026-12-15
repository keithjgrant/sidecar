import React from 'react';
import { Link } from 'gatsby';
import type { Drink } from '../../types';
import type { IGatsbyImageData } from 'gatsby-plugin-image';
import { getTagKind } from '../../config/tagTaxonomy';
import { SPIRIT_PARENTS, LIQUEUR_PARENTS } from '../../config/barConfig';
import glasses from '../svg/glasses';

export interface DrinkItemProps {
  drink: Drink;
  image?: { gatsbyImageData: IGatsbyImageData };
}

const LIST_TAG_KINDS = ['spirit', 'liqueur', 'amaro', 'vermouth', 'citrus'];
export default function DrinkItem({ drink }: DrinkItemProps) {
  // console.log(drink);
  const tags = (drink.tags ?? []).filter((tag) => {
    if (!LIST_TAG_KINDS.includes(getTagKind(tag))) {
      return false;
    }

    if (Object.keys(SPIRIT_PARENTS).includes(tag)) {
      return false;
    }
    if (Object.keys(LIQUEUR_PARENTS).includes(tag)) {
      return false;
    }

    return true;
  });
  const GlassSvg =
    glasses[drink.glass as keyof typeof glasses] || glasses.rocks;

  return (
    <li>
      <Link key={drink.basename} to={drink.path} className="drink-item">
        <GlassSvg />
        <div className="stack" data-stack-gap="sm">
          <div className="drink-item__name">{drink.title}</div>
          <ul className="tag-preview">
            {tags.map((tag) => (
              <li key={tag}>{tag.replaceAll('-', ' ')}</li>
            ))}
          </ul>
        </div>
      </Link>
    </li>
  );
}
