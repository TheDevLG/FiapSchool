import React, { useRef, useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, {
  FadeInUp,
  FadeOut,
  LinearTransition,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { Icon } from '@/presentation/components';
import {
  Box,
  Text,
  durations,
  easings,
  enterUp,
  theme,
} from '@/presentation/theme';
import type { Term } from '@/domain/entities';
import { strings } from '@/shared/strings/pt-BR';

import { SubjectRow } from './SubjectRow';

type TermAccordionProps = {
  term: Term;
  index: number;
  // Fires on open and on collapse, so the term stays pinned to the top either way.
  onFocus?: (offsetY: number) => void;
};

const CARD_HEIGHT = 90;
const CHEVRON_SIZE = 14;

export function TermAccordion({ term, index, onFocus }: TermAccordionProps) {
  const [open, setOpen] = useState(false);
  const progress = useSharedValue(0);
  const offsetY = useRef(0);

  const chevronStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${progress.value * 180}deg` }],
  }));

  const toggle = () => {
    const next = !open;
    progress.value = withTiming(next ? 1 : 0, {
      duration: next ? durations.fast : durations.slow,
      easing: easings.standard,
    });
    setOpen(next);
    onFocus?.(offsetY.current);
  };

  return (
    <Animated.View
      entering={enterUp(index + 2)}
      layout={LinearTransition.duration(open ? durations.fast : durations.slow)}
      onLayout={event => {
        offsetY.current = event.nativeEvent.layout.y;
      }}
      style={open ? styles.openSpacing : styles.closedSpacing}>
      <Pressable onPress={toggle}>
        <Box
          height={CARD_HEIGHT}
          justifyContent="center"
          backgroundColor="surfaceElevated"
          borderRadius="card"
          paddingHorizontal="m">
          <Box
            flexDirection="row"
            alignItems="center"
            justifyContent="space-between">
            <Text variant="bodyBold" color="primary">
              {strings.report.term(term.number)}
            </Text>
            <Animated.View style={chevronStyle}>
              <Icon name="chevron-down" size={CHEVRON_SIZE} color="primary" />
            </Animated.View>
          </Box>
        </Box>
      </Pressable>

      {open ? (
        <Animated.View
          entering={FadeInUp.duration(durations.fast)}
          exiting={FadeOut.duration(durations.slow)}
          style={styles.subjects}>
          {term.subjects.map((subject, subjectIndex) => (
            <SubjectRow
              key={subject.name}
              subject={subject}
              first={subjectIndex === 0}
            />
          ))}
        </Animated.View>
      ) : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  closedSpacing: { marginBottom: theme.spacing.ml },
  openSpacing: { marginBottom: theme.spacing.xxl },
  subjects: { marginTop: theme.spacing.ml, marginLeft: theme.spacing.m },
});
