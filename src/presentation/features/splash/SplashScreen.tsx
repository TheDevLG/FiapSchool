import React, { useEffect } from 'react';
import { Image, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { Box, durations, easings } from '@/presentation/theme';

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

  useEffect(() => {
    opacity.value = withTiming(1, {
      duration: durations.slow,
      easing: easings.decelerate,
    });
    scale.value = withTiming(1, {
      duration: durations.slow,
      easing: easings.decelerate,
    });

    const timer = setTimeout(onFinish, HOLD_MS);
    return () => clearTimeout(timer);
  }, [onFinish, opacity, scale]);

  const logoStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <Box
      backgroundColor="background"
      alignItems="center"
      justifyContent="center"
      style={StyleSheet.absoluteFill}>
      <Animated.View style={logoStyle}>
        <Image source={logoImage} style={styles.logo} resizeMode="contain" />
      </Animated.View>
    </Box>
  );
}

const styles = StyleSheet.create({
  logo: { width: 220, height: 36 },
});
