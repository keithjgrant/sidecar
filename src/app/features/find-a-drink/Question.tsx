import React, { useEffect } from 'react';
import { navigate } from 'gatsby';
import type { QuestionDef } from './types';

interface QuestionProps {
  question: QuestionDef;
  selectedAnswer: string | null;
  onAnswer: (answer: string) => void;
}

export default function Question({
  question,
  selectedAnswer,
  onAnswer,
}: QuestionProps) {
  useEffect(() => {
    const url = new URL(window.location.href);
    const answer = url.searchParams.get(question.key);
    if (answer) {
      onAnswer(answer);
    }
  }, []);

  return (
    <div className="stack" data-stack-gap="xs">
      <p>...{question.prompt}</p>
      <div className="selection-buttons">
        {question.options.map(([value, label]) => (
          <button
            type="button"
            key={value}
            aria-pressed={selectedAnswer === value}
            onClick={() => {
              setUrlParam(question.key, value);
              onAnswer(value);
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

function setUrlParam(key: string, value: string): void {
  const url = new URL(window.location.href);
  url.searchParams.set(key, value);
  navigate(`${url.pathname}${url.search}`, { replace: true });
}
