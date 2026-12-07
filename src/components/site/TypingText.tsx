import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const phrases = [
  "Hi, We Are DeePeace Agency",
  "You Are In The Right Place",
] as const;

export function TypingText() {
  const shouldReduceMotion = useReducedMotion();
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [characterCount, setCharacterCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const phrase = phrases[phraseIndex] ?? phrases[0];

  useEffect(() => {
    if (shouldReduceMotion) {
      setPhraseIndex(0);
      setCharacterCount(phrases[0].length);
      setIsDeleting(false);
      return;
    }

    const isComplete = !isDeleting && characterCount === phrase.length;
    const isEmpty = isDeleting && characterCount === 0;
    const delay = isComplete ? 1600 : isEmpty ? 350 : isDeleting ? 40 : 70;

    const timer = window.setTimeout(() => {
      if (isComplete) {
        setIsDeleting(true);
      } else if (isEmpty) {
        setIsDeleting(false);
        setPhraseIndex((current) => (current + 1) % phrases.length);
      } else {
        setCharacterCount((current) =>
          Math.max(0, Math.min(phrase.length, current + (isDeleting ? -1 : 1))),
        );
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [characterCount, isDeleting, phrase, shouldReduceMotion]);

  return (
    <p className="flex min-h-7 items-center whitespace-nowrap font-display text-base font-bold tracking-tight text-foreground sm:min-h-8 sm:text-2xl">
      <span className="sr-only">{phrases.join(". ")}</span>
      <span aria-hidden="true">{phrase.slice(0, characterCount)}</span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-[1.1em] w-0.5 animate-pulse bg-foreground motion-reduce:animate-none"
      />
    </p>
  );
}
