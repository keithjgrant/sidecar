import React from 'react';
import styled from 'styled-components';
import glasses from '../../components/svg/glasses';

const SvgWrapper = styled.div`
  margin: 0 auto;
  padding-top: 1.3em;

  & svg {
    height: auto;
    max-height: 80px;
    max-block-size: var(--_icon-size, 80px);
    color: color-mix(var(--text-brand) 75%, transparent 25%);
  }

  @media (min-width: 480px) {
    padding-top: 2.1em;

    & svg {
      max-height: 80px;
    }
  }
`;

import type { DecideDrink } from './types';

export interface ResultImageProps {
  drink: DecideDrink;
}

export default function ResultImage({ drink }: ResultImageProps) {
  const { glass } = drink;
  // TODO: share lookup function with ../CocktailThumbnail and CocktailImage?
  const GlassSvg = glasses[glass as keyof typeof glasses] || glasses.rocks;

  return (
    <SvgWrapper>
      <GlassSvg />
    </SvgWrapper>
  );
}
