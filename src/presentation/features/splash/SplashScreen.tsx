import React, { useEffect } from 'react';
import { Image, StyleSheet } from 'react-native';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { durations, easings, theme } from '@/presentation/theme';

import logoImage from '@/assets/images/logo.png';

// How long the logo stays before the app is revealed. The lifecycle is driven by a
// JS timer (not an animation callback) so it stays deterministic and easy to clean up.
const HOLD_MS = 1200;

type SplashScreenProps = {
  onFinish: () => void;
};

export function SplashScreen({ onFinish }: SplashScreenProps) {
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.9);
  const containerOpacity = useSharedValue(1);

  useEffect(() => {
    opacity.value = withTiming(1, {
      duration: durations.slow,
      easing: easings.decelerate,
    });
    scale.value = withTiming(1, {
      duration: durations.slow,
      easing: easings.decelerate,
    });

    const timer = setTimeout(() => {
      // Fade the whole splash out to cross-dissolve into the app already mounted
      // beneath it, instead of cutting to it. onFinish unmounts once the fade ends.
      containerOpacity.value = withTiming(
        0,
        { duration: durations.base, easing: easings.accelerate },
        finished => {
          if (finished) {
            runOnJS(onFinish)();
          }
        },
      );
    }, HOLD_MS);
    return () => clearTimeout(timer);
  }, [onFinish, opacity, scale, containerOpacity]);

  const containerStyle = useAnimatedStyle(() => ({
    opacity: containerOpacity.value,
  }));

  const logoStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={[styles.container, containerStyle]}>
      <Animated.View style={logoStyle}>
        <Image source={logoImage} style={styles.logo} resizeMode="contain" />
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: { width: 220, height: 36 },
});
