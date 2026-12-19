import React, { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, View } from 'react-native';
import { useKeyboardAnimation } from 'react-native-keyboard-controller';

import { durations } from '@/presentation/theme';

const DEFAULT_KEYBOARD_GAP = 24;
// Over the keyboard's final descent, ease the reserved-space lift back out in
// step with it, instead of dropping it in the last pixel before it closes.
const RESERVED_LIFT_RELEASE = 96;
// Lock the measurement in once the field's bottom holds steady for this many
// frames, or give up polling after this many, whichever comes first.
const STABLE_FRAMES = 2;
const MAX_SETTLE_FRAMES = 60;

type UseKeyboardLiftOptions = {
  // Extra room to keep visible below the tracked field (e.g. an error message).
  extraBottomSpace?: number;
  // Minimum gap between the keyboard top and the tracked field's bottom.
  gap?: number;
};

type FieldRef = React.ComponentRef<typeof View>;

type KeyboardLift = {
  translateY: Animated.AnimatedAddition;
  fieldRef: React.RefObject<FieldRef | null>;
  onFieldLayout: () => void;
};

// Lifts content just enough to clear the keyboard, keeping the tracked field
// (and any reserved space below it) visible regardless of which input is focused.
export function useKeyboardLift({
  extraBottomSpace = 0,
  gap = DEFAULT_KEYBOARD_GAP,
}: UseKeyboardLiftOptions = {}): KeyboardLift {
  const { height: keyboardHeight } = useKeyboardAnimation();
  const fieldRef = useRef<FieldRef | null>(null);
  const measuredRef = useRef(false);
  const settlingRef = useRef(false);
  const [fieldBottom, setFieldBottom] = useState(0);
  const windowHeight = Dimensions.get('window').height;

  // The field mounts inside an entrance animation, so a single measureInWindow
  // at layout time reads a transform-shifted position and under-reports the
  // bottom. Poll across frames until the measured bottom stops moving (the
  // entrance has settled), then lock it in. This resolves before any keyboard
  // interaction, so it never races the lift transform (which measureInWindow
  // would also offset).
  const onFieldLayout = () => {
    if (measuredRef.current || settlingRef.current) {
      return;
    }
    settlingRef.current = true;
    let previousBottom = -1;
    let stableFrames = 0;
    let elapsedFrames = 0;

    const settle = () => {
      elapsedFrames += 1;
      const timedOut = elapsedFrames >= MAX_SETTLE_FRAMES;
      fieldRef.current?.measureInWindow((_x, y, _width, height) => {
        if (height <= 0) {
          if (timedOut) {
            settlingRef.current = false;
          } else {
            requestAnimationFrame(settle);
          }
          return;
        }
        const bottom = y + height;
        if (Math.abs(bottom - previousBottom) < 1) {
          stableFrames += 1;
        } else {
          stableFrames = 0;
          previousBottom = bottom;
        }
        if (stableFrames >= STABLE_FRAMES || timedOut) {
          setFieldBottom(bottom);
          measuredRef.current = true;
          settlingRef.current = false;
          return;
        }
        requestAnimationFrame(settle);
      });
    };

    requestAnimationFrame(settle);
  };

  // The hook's height goes 0 -> -keyboardHeight. Lift only once the keyboard
  // would cover the tracked field.
  const liftThreshold = Math.max(1, windowHeight - fieldBottom - gap);
  const baseTranslateY = keyboardHeight.interpolate({
    inputRange: [-(liftThreshold + 1), -liftThreshold, 0],
    outputRange: [-1, 0, 0],
    extrapolateLeft: 'extend',
    extrapolateRight: 'clamp',
  });

  // Reserved room below the field (e.g. an error message) gets its own timed
  // lift, so it eases in and out instead of snapping when the caller toggles
  // extraBottomSpace. It applies only while the keyboard is up — otherwise the
  // field and the space below it already sit in view and need no lift.
  const reservedSpace = useRef(new Animated.Value(extraBottomSpace)).current;
  useEffect(() => {
    Animated.timing(reservedSpace, {
      toValue: extraBottomSpace,
      duration: durations.base,
      useNativeDriver: true,
    }).start();
  }, [extraBottomSpace, reservedSpace]);

  const keyboardLiftSign = keyboardHeight.interpolate({
    inputRange: [-RESERVED_LIFT_RELEASE, 0],
    outputRange: [-1, 0],
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const translateY = Animated.add(
    baseTranslateY,
    Animated.multiply(reservedSpace, keyboardLiftSign),
  );

  return { translateY, fieldRef, onFieldLayout };
}
