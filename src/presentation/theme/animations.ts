import {
  Easing,
  FadeInDown,
  FadeInUp,
  FadeOutUp,
} from 'react-native-reanimated';

export const durations = {
  fast: 150,
  base: 250,
  slow: 400,
} as const;

export const easings = {
  standard: Easing.bezier(0.4, 0, 0.2, 1),
  decelerate: Easing.out(Easing.cubic),
  accelerate: Easing.in(Easing.cubic),
} as const;

// Delay between staggered siblings on screen entrance.
const STAGGER = 50;

// Fade/slide-up entrance; pass the sibling index to stagger it.
export function enterUp(index = 0) {
  return FadeInUp.duration(durations.base).delay(index * STAGGER);
}

// Fade/slide-down entrance (e.g. a logo descending into place).
export function enterDown(index = 0) {
  return FadeInDown.duration(durations.base).delay(index * STAGGER);
}

// Fade/slide-up exit, for a transient element (e.g. a validation message) that
// is removed; quicker than the entrance so it clears without lingering.
export function exitUp() {
  return FadeOutUp.duration(durations.fast);
}
