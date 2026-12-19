import React, { useState } from 'react';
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
import { Box, Text, durations, easings, theme } from '@/presentation/theme';
import type { SubjectGrade } from '@/domain/entities';
import { formatAbsences, formatGrade } from '@/shared/utils/grade';
import { strings } from '@/shared/strings/pt-BR';

type SubjectRowProps = {
  subject: SubjectGrade;
  first?: boolean;
};

const CHEVRON_SIZE = 14;

export function SubjectRow({ subject, first = false }: SubjectRowProps) {
  const [open, setOpen] = useState(false);
  const progress = useSharedValue(0);

  const chevronStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${progress.value * 180}deg` }],
  }));

  const toggle = () => {
    setOpen(current => {
      progress.value = withTiming(current ? 0 : 1, {
        duration: durations.fast,
        easing: easings.standard,
      });
      return !current;
    });
  };

  return (
    <Animated.View
      layout={LinearTransition.duration(durations.fast)}
      style={first ? undefined : styles.spacing}>
      <Pressable onPress={toggle} hitSlop={styles.hitSlop}>
        <Box
          flexDirection="row"
          alignItems="center"
          justifyContent="space-between">
          <Text variant="captionMedium">{subject.name.toUpperCase()}</Text>
          <Animated.View style={chevronStyle}>
            <Icon name="chevron-down" size={CHEVRON_SIZE} color="primary" />
          </Animated.View>
        </Box>
      </Pressable>

      {open ? (
        <Animated.View
          entering={FadeInUp.duration(durations.fast)}
          exiting={FadeOut.duration(durations.fast)}>
          <Box flexDirection="row" marginTop="sm">
            <Text variant="captionMedium" style={styles.label}>
              {strings.report.gradeLabel}
            </Text>
            <Text variant="captionMedium">{formatGrade(subject.grade)}</Text>
          </Box>
          <Box flexDirection="row" marginTop="xs">
            <Text variant="captionMedium" style={styles.label}>
              {strings.report.absencesLabel}
            </Text>
            <Text variant="captionMedium">
              {formatAbsences(subject.absences)}
            </Text>
          </Box>
        </Animated.View>
      ) : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  spacing: { marginTop: theme.spacing.l },
  label: { width: 51 },
  // The 17dp row is a small touch target; enlarge it without affecting layout.
  hitSlop: { top: 10, bottom: 10 },
});
