import React, { useMemo, useState, useEffect, useCallback } from 'react';
import { Link } from 'gatsby';
import BarFilterNotice from '../my-bar/BarFilterNotice';
import ResultItem from './ResultItem';
import getWeightedRandom from './getWeightedRandom';
import type { ScoredDrink } from './getWeightedRandom';
import { scoreAndCutoff } from './scoreAnswers';
import type { DecideDrink, QuestionDef } from './types';

const NUM_RESULTS = 3;

interface ResultsProps {
  drinks: DecideDrink[];
  questions: QuestionDef[];
  answers: string[];
  imageMap: Record<string, unknown>;
  isFilteringByBar?: boolean;
  isUnfilteredView?: boolean;
}

export default function Results({
  drinks,
  questions,
  answers,
  isFilteringByBar = false,
  isUnfilteredView = false,
}: ResultsProps) {
  const results = useMemo(
    () => scoreAndCutoff(drinks, questions, answers),
    [drinks, questions, answers]
  );

  const [weightedSelection, setWeightedSelection] = useState<ScoredDrink[]>([]);

  const selectWeightedSelection = useCallback(() => {
    setWeightedSelection(getWeightedRandom(results, NUM_RESULTS));
  }, [results]);

  useEffect(() => {
    selectWeightedSelection();
  }, [selectWeightedSelection]);

  if (results.length === 0) {
    return (
      <div className="find-drink-results stack">
        <BarFilterNotice
          active={isFilteringByBar}
          isUnfilteredView={isUnfilteredView}
        />
        <p>
          No matches. Try different answers
          {isFilteringByBar ? (
            <>
              {' '}
              or add to <Link to="/my-bar">your bar</Link>
            </>
          ) : null}
          .
        </p>
      </div>
    );
  }

  return (
    <div className="find-drink-results stack">
      <div className="split">
        <p>Try one of these:</p>
        <button className="button" onClick={selectWeightedSelection}>
          Re-roll
        </button>
      </div>
      <BarFilterNotice
        active={isFilteringByBar}
        isUnfilteredView={isUnfilteredView}
      />
      <ul className="preview-list">
        {weightedSelection.map((drink) => {
          return <ResultItem key={drink.path} drink={drink} />;
        })}
      </ul>
    </div>
  );
}
