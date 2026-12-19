import React, { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { Box, Text, durations, easings, theme } from '@/presentation/theme';
import type { Theme } from '@/presentation/theme';

import { Icon } from './Icon';

export type DropdownOption = {
  key: string;
  label: string;
};

type Spacing = keyof Theme['spacing'];

type DropdownProps = {
  options: DropdownOption[];
  selectedKey: string;
  onSelect: (key: string) => void;
  // Trigger/panel horizontal inset (Agenda uses 16, Boletim 12).
  paddingHorizontal?: Spacing;
};

const TRIGGER_HEIGHT = 45;
const PANEL_GAP = 7;
const CHEVRON_SIZE = 14;

export function Dropdown({
  options,
  selectedKey,
  onSelect,
  paddingHorizontal = 'ml',
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const progress = useSharedValue(0);

  const chevronStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${progress.value * 180}deg` }],
  }));

  const panelStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateY: (1 - progress.value) * -8 }],
  }));

  const selectedLabel =
    options.find((option) => option.key === selectedKey)?.label ?? '';

  const animateTo = (next: boolean) => {
    progress.value = withTiming(next ? 1 : 0, {
      duration: durations.fast,
      easing: easings.standard,
    });
  };

  const toggle = () => {
    setOpen((current) => {
      animateTo(!current);
      return !current;
    });
  };

  const close = () => {
    setOpen(false);
    animateTo(false);
  };

  const handleSelect = (key: string) => {
    onSelect(key);
    close();
  };

  return (
    <Box zIndex="overlay" style={styles.root}>
      <Pressable
        onPress={toggle}
        accessibilityRole="button"
        accessibilityLabel={selectedLabel}
        accessibilityState={{ expanded: open }}>
        <Box
          flexDirection="row"
          alignItems="center"
          justifyContent="space-between"
          height={TRIGGER_HEIGHT}
          backgroundColor="surface"
          borderRadius="card"
          paddingHorizontal={paddingHorizontal}>
          <Text variant="body">{selectedLabel}</Text>
          <Animated.View style={chevronStyle}>
            <Icon name="chevron-down" size={CHEVRON_SIZE} color="textPrimary" />
          </Animated.View>
        </Box>
      </Pressable>

      {open ? (
        <>
          <Pressable
            style={styles.backdrop}
            onPress={close}
            accessibilityElementsHidden
            importantForAccessibility="no"
          />
          <Animated.View style={[styles.panel, panelStyle]}>
            <Box
              backgroundColor="surface"
              borderRadius="card"
              paddingVertical="ml"
              paddingHorizontal={paddingHorizontal}>
              {options.map((option, index) => (
                <Pressable
                  key={option.key}
                  onPress={() => handleSelect(option.key)}
                  accessibilityRole="menuitem"
                  accessibilityState={{ selected: option.key === selectedKey }}>
                  <Text
                    variant="body"
                    style={index > 0 ? styles.optionSpacing : undefined}>
                    {option.label}
                  </Text>
                </Pressable>
              ))}
            </Box>
          </Animated.View>
        </>
      ) : null}
    </Box>
  );
}

const styles = StyleSheet.create({
  root: { position: 'relative' },
  backdrop: {
    position: 'absolute',
    top: TRIGGER_HEIGHT,
    left: 0,
    right: 0,
    height: 700,
  },
  panel: {
    position: 'absolute',
    top: TRIGGER_HEIGHT + PANEL_GAP,
    left: 0,
    right: 0,
  },
  optionSpacing: { marginTop: theme.spacing.ml },
});
