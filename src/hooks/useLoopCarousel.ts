'use client';
import { useCallback, useEffect, useReducer, useSyncExternalStore } from 'react';

/**
 * State for an infinite, sliding carousel.
 *
 * The track renders a copy of the last slide before the first and a copy of the
 * first slide after the last: [last, 0, 1, ..., n-1, first]. Moving past either
 * end animates onto the copy, then jumps without animation to the real slide, so
 * the carousel always keeps moving in the same direction instead of rewinding.
 */

type State = { pos: number; animate: boolean };
type Action =
  | { type: 'move'; delta: 1 | -1 }
  | { type: 'goto'; index: number }
  | { type: 'settle' }
  | { type: 'enableAnimation' };

const createReducer = (count: number) => (state: State, action: Action): State => {
  switch (action.type) {
    case 'move': {
      const pos = state.pos + action.delta;
      // Ignore clicks that would run past a copy before the jump back has happened.
      if (pos < 0 || pos > count + 1) return state;
      return { pos, animate: true };
    }
    case 'goto':
      return { pos: action.index + 1, animate: true };
    case 'settle':
      if (state.pos === 0) return { pos: count, animate: false };
      if (state.pos === count + 1) return { pos: 1, animate: false };
      return state;
    case 'enableAnimation':
      return state.animate ? state : { ...state, animate: true };
  }
};

const subscribeVisibility = (onChange: () => void) => {
  document.addEventListener('visibilitychange', onChange);
  return () => document.removeEventListener('visibilitychange', onChange);
};

/** True while the browser tab is visible. Always true during server rendering. */
export function usePageVisible() {
  return useSyncExternalStore(
    subscribeVisibility,
    () => document.visibilityState === 'visible',
    () => true,
  );
}

type Options = {
  count: number;
  /** Time each slide stays on screen while playing, in ms. */
  interval: number;
  /** Duration of the slide animation, in ms. Use 0 when motion is reduced. */
  transitionMs: number;
  playing: boolean;
};

export function useLoopCarousel({ count, interval, transitionMs, playing }: Options) {
  const [state, dispatch] = useReducer(createReducer(count), { pos: 1, animate: true });
  const { pos, animate } = state;

  // After the slide animation ends, jump from a copy to the real slide.
  useEffect(() => {
    if (pos !== 0 && pos !== count + 1) return;
    const t = setTimeout(() => dispatch({ type: 'settle' }), transitionMs);
    return () => clearTimeout(t);
  }, [pos, count, transitionMs]);

  // Turn animation back on once the jump has been painted.
  useEffect(() => {
    if (animate) return;
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => dispatch({ type: 'enableAnimation' }));
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [animate]);

  // Autoplay. The timer restarts whenever the slide changes, so manual
  // navigation always gives the new slide its full time on screen.
  useEffect(() => {
    if (!playing || count < 2) return;
    const t = setTimeout(() => dispatch({ type: 'move', delta: 1 }), interval);
    return () => clearTimeout(t);
  }, [playing, pos, count, interval]);

  const next = useCallback(() => dispatch({ type: 'move', delta: 1 }), []);
  const prev = useCallback(() => dispatch({ type: 'move', delta: -1 }), []);
  const goTo = useCallback((index: number) => dispatch({ type: 'goto', index }), []);

  return {
    /** Position in the track, copies included. */
    pos,
    /** Index of the slide on screen, 0 to count - 1. */
    active: (pos - 1 + count) % count,
    animate,
    next,
    prev,
    goTo,
  };
}
