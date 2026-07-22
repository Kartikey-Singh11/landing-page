'use client';

import { useEffect, useState } from 'react';

type Props = {
  phrases: string[];
  className?: string;
  typeSpeed?: number;
  deleteSpeed?: number;
  pauseTime?: number;
};

export default function TypingText({
  phrases,
  className = '',
  typeSpeed = 90,
  deleteSpeed = 45,
  pauseTime = 1600,
}: Props) {
  const [display, setDisplay] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIndex % phrases.length];

    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && display === current) {
      timeout = setTimeout(() => setIsDeleting(true), pauseTime);
    } else if (isDeleting && display === '') {
      setIsDeleting(false);
      setPhraseIndex((i) => (i + 1) % phrases.length);
    } else {
      timeout = setTimeout(
        () => {
          if (isDeleting) {
            setDisplay((d) => d.slice(0, -1));
          } else {
            setDisplay(current.slice(0, display.length + 1));
          }
        },
        isDeleting ? deleteSpeed : typeSpeed,
      );
    }

    return () => clearTimeout(timeout);
  }, [display, isDeleting, phraseIndex, phrases, typeSpeed, deleteSpeed, pauseTime]);

  return (
    <span className={className} aria-live="polite">
      {display}
      <span className="cursor-blink ml-0.5 inline-block w-[3px] -translate-y-[2px] self-center bg-iimgold-bright align-middle" style={{ height: '0.9em' }} />
    </span>
  );
}
