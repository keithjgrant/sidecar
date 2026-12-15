import React, { useEffect, useRef, useState } from 'react';
import { sectionIdForLetter } from '../lib/alphaGroup';

function scrollToLetter(prefix: string, letter: string): void {
  const el = document.getElementById(sectionIdForLetter(prefix, letter));
  if (!el) {
    return;
  }
  const top = el.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top, left: 0, behavior: 'auto' });
}

interface AlphaIndexProps {
  letters: string[];
  /** Prefix for section element ids (e.g. alpha-drink). */
  idPrefix: string;
}

export default function AlphaIndex({ letters, idPrefix }: AlphaIndexProps) {
  const railRef = useRef<HTMLElement>(null);
  const lettersRef = useRef(letters);
  const [activeLetter, setActiveLetter] = useState<string | null>(null);
  const [isScrubbing, setIsScrubbing] = useState(false);

  lettersRef.current = letters;

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) {
      return undefined;
    }

    const letterFromClientY = (clientY: number): string | null => {
      const current = lettersRef.current;
      if (!current.length) {
        return null;
      }
      const rect = rail.getBoundingClientRect();
      if (rect.height <= 0) {
        return null;
      }
      const y = Math.min(Math.max(clientY - rect.top, 0), rect.height - 0.001);
      const index = Math.floor((y / rect.height) * current.length);
      return current[Math.min(index, current.length - 1)] ?? null;
    };

    const scrubTo = (clientY: number) => {
      const letter = letterFromClientY(clientY);
      if (!letter) {
        return;
      }
      setActiveLetter(letter);
      scrollToLetter(idPrefix, letter);
    };

    const onTouchStart = (event: TouchEvent) => {
      event.preventDefault();
      setIsScrubbing(true);
      scrubTo(event.touches[0].clientY);
    };

    const onTouchMove = (event: TouchEvent) => {
      event.preventDefault();
      scrubTo(event.touches[0].clientY);
    };

    const onTouchEnd = () => {
      setIsScrubbing(false);
      setActiveLetter(null);
    };

    rail.addEventListener('touchstart', onTouchStart, { passive: false });
    rail.addEventListener('touchmove', onTouchMove, { passive: false });
    rail.addEventListener('touchend', onTouchEnd);
    rail.addEventListener('touchcancel', onTouchEnd);

    return () => {
      rail.removeEventListener('touchstart', onTouchStart);
      rail.removeEventListener('touchmove', onTouchMove);
      rail.removeEventListener('touchend', onTouchEnd);
      rail.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [idPrefix]);

  if (letters.length < 2) {
    return null;
  }

  return (
    <>
      <nav ref={railRef} className="alpha-rail" aria-label="Jump to letter">
        {letters.map((letter) => (
          <button
            key={letter}
            type="button"
            data-active={activeLetter === letter ? 'true' : 'false'}
            aria-label={`Jump to ${letter === '#' ? 'numbers' : letter}`}
            onClick={() => {
              setActiveLetter(letter);
              scrollToLetter(idPrefix, letter);
            }}
          >
            {letter}
          </button>
        ))}
      </nav>
      {isScrubbing && activeLetter ? (
        <div className="alpha-hud" aria-hidden>
          {activeLetter}
        </div>
      ) : null}
    </>
  );
}
