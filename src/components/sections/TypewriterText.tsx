"use client";

import { useState, useEffect, useRef } from "react";

interface TypewriterTextProps {
  phrases: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function TypewriterText({
  phrases,
  typingSpeed = 50,
  deletingSpeed = 30,
  pauseDuration = 2500,
  className,
  style,
}: TypewriterTextProps) {
  const [displayText, setDisplayText] = useState("");
  const [phase, setPhase] = useState<"idle" | "typing" | "deleting">("idle");
  const phraseIndexRef = useRef(0);
  const hasStarted = useRef(false);

  // Main animation loop
  useEffect(() => {
    if (phase === "idle") {
      if (!hasStarted.current) {
        hasStarted.current = true;
        const delay = setTimeout(() => setPhase("typing"), 800);
        return () => clearTimeout(delay);
      }
      return;
    }

    const currentPhrase = phrases[phraseIndexRef.current];
    let timeout: ReturnType<typeof setTimeout>;

    if (phase === "typing") {
      if (displayText.length < currentPhrase.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentPhrase.slice(0, displayText.length + 1));
        }, typingSpeed);
      } else {
        timeout = setTimeout(() => setPhase("deleting"), pauseDuration);
      }
    } else if (phase === "deleting") {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText((prev) => prev.slice(0, -1));
        }, deletingSpeed);
      } else {
        phraseIndexRef.current = (phraseIndexRef.current + 1) % phrases.length;
        timeout = setTimeout(() => setPhase("typing"), 0);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, phase, phrases, typingSpeed, deletingSpeed, pauseDuration]);

  return (
    <span className={className} style={style} suppressHydrationWarning>
      {displayText}
      <span className="typewriter-cursor" aria-hidden="true" />
    </span>
  );
}
