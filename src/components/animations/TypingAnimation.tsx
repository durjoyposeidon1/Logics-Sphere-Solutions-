import React, { useState, useEffect } from 'react';

export interface TypingAnimationProps {
  /** Array of phrases to rotate through */
  phrases: string[];
  /** Milliseconds per character while typing */
  typingSpeed?: number;
  /** Milliseconds per character while deleting */
  deletingSpeed?: number;
  /** Milliseconds to pause after completing a phrase */
  pauseDuration?: number;
  /** Milliseconds to pause before starting deletion */
  deletePauseDuration?: number;
  /** Extra container className */
  className?: string;
  /** ClassName applied to the typed text */
  textClassName?: string;
  /** Custom cursor character or symbol */
  cursor?: string;
  /** ClassName applied to cursor */
  cursorClassName?: string;
  /** Whether to loop infinitely */
  loop?: boolean;
  /** Optional static prefix */
  prefix?: string;
  /** Optional static suffix */
  suffix?: string;
}

export const TypingAnimation: React.FC<TypingAnimationProps> = ({
  phrases,
  typingSpeed = 65,
  deletingSpeed = 35,
  pauseDuration = 2200,
  deletePauseDuration = 400,
  className = '',
  textClassName = 'text-transparent bg-clip-text bg-gradient-to-r from-[#2EA8FF] via-[#70C5FF] to-white font-extrabold',
  cursor = '|',
  cursorClassName = 'text-[#2EA8FF] font-bold ml-0.5 animate-cursor-blink',
  loop = true,
  prefix = '',
  suffix = '',
}) => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!phrases || phrases.length === 0) return;

    const currentPhrase = phrases[phraseIndex] || '';

    // If waiting at the end of word or start of word
    if (isPaused) {
      const pauseTimer = setTimeout(() => {
        setIsPaused(false);
        if (!isDeleting) {
          // Finished typing word, start deleting
          setIsDeleting(true);
        } else {
          // Finished deleting word, move to next phrase
          setIsDeleting(false);
          if (phraseIndex < phrases.length - 1) {
            setPhraseIndex((prev) => prev + 1);
          } else if (loop) {
            setPhraseIndex(0);
          }
        }
      }, isDeleting ? deletePauseDuration : pauseDuration);

      return () => clearTimeout(pauseTimer);
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        // Typing forward
        const nextText = currentPhrase.slice(0, currentText.length + 1);
        setCurrentText(nextText);

        if (nextText === currentPhrase) {
          // Finished typing word, trigger pause
          setIsPaused(true);
        }
      } else {
        // Deleting backward
        const nextText = currentPhrase.slice(0, currentText.length - 1);
        setCurrentText(nextText);

        if (nextText === '') {
          // Finished deleting, trigger small pause before next word
          setIsPaused(true);
        }
      }
    }, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timer);
  }, [
    currentText,
    isDeleting,
    isPaused,
    phraseIndex,
    phrases,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
    deletePauseDuration,
    loop,
  ]);

  return (
    <span className={`inline-flex items-baseline ${className}`} aria-label={phrases[phraseIndex]}>
      {prefix && <span className="mr-1.5">{prefix}</span>}
      <span className={textClassName}>
        {currentText}
      </span>
      <span className={cursorClassName} aria-hidden="true">
        {cursor}
      </span>
      {suffix && <span className="ml-1.5">{suffix}</span>}
    </span>
  );
};
