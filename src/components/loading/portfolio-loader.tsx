"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./portfolio-loader.module.css";

const SESSION_KEY = "portfolio-loader-seen";
const ENTRANCE_MS = 460;
const SETTLE_MS = 600;
const OPENING_MS = 1050;
const EXIT_MS = 360;
const RETURN_OPENING_MS = 260;
const REDUCED_OPENING_MS = 180;
const FALLBACK_MS = 3500;

type LoaderPhase = "entering" | "waiting" | "opening" | "complete";
type LoaderSpeed = "standard" | "returning";

export function PortfolioLoader() {
  const [visible, setVisible] = useState(true);
  const [phase, setPhase] = useState<LoaderPhase>("entering");
  const [speed, setSpeed] = useState<LoaderSpeed>("standard");
  const finished = useRef(false);
  const initialSessionState = useRef<boolean | null>(null);

  useEffect(() => {
    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reducedMotion = reduceQuery.matches;
    const seen = initialSessionState.current ?? (() => {
      try {
        return window.sessionStorage.getItem(SESSION_KEY) === "true";
      } catch {
        return false;
      }
    })();
    initialSessionState.current = seen;
    const initialStateFrame = window.requestAnimationFrame(() => {
      setSpeed(seen ? "returning" : "standard");
    });

    let waitingTimer = 0;
    let openingTimer = 0;
    let completeTimer = 0;
    let fallbackTimer = 0;
    const finish = () => {
      if (finished.current) return;
      finished.current = true;
      window.clearTimeout(waitingTimer);
      window.clearTimeout(openingTimer);
      window.clearTimeout(fallbackTimer);
      setPhase("complete");
      completeTimer = window.setTimeout(
        () => setVisible(false),
        reducedMotion ? 120 : EXIT_MS,
      );
    };

    const entrance = seen || reducedMotion ? 40 : ENTRANCE_MS;
    const settle = seen || reducedMotion ? 0 : SETTLE_MS;
    const opening = seen
      ? RETURN_OPENING_MS
      : reducedMotion
        ? REDUCED_OPENING_MS
        : OPENING_MS;

    waitingTimer = window.setTimeout(() => setPhase("waiting"), entrance);
    openingTimer = window.setTimeout(() => setPhase("opening"), entrance + settle);
    const exitTimer = window.setTimeout(finish, entrance + settle + opening);
    fallbackTimer = window.setTimeout(() => {
      if (finished.current) return;
      finished.current = true;
      setVisible(false);
    }, FALLBACK_MS);

    try {
      window.sessionStorage.setItem(SESSION_KEY, "true");
    } catch {
      // Storage is optional: the timers above always reveal the page safely.
    }

    return () => {
      window.cancelAnimationFrame(initialStateFrame);
      window.clearTimeout(waitingTimer);
      window.clearTimeout(openingTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(fallbackTimer);
      window.clearTimeout(completeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={styles.loader}
      data-phase={phase}
      data-speed={speed}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <span
        className={`${styles.curtain} ${styles.curtainLeft}`}
        aria-hidden="true"
      />
      <span
        className={`${styles.curtain} ${styles.curtainRight}`}
        aria-hidden="true"
      />
      <p className={styles.label}>Loading portfolio</p>
    </div>
  );
}
