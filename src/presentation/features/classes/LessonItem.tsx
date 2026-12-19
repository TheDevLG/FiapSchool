import React from 'react';
import { StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';

import { Box, Text, enterUp, theme } from '@/presentation/theme';
import type { ClassSession } from '@/domain/entities';

type LessonItemProps = {
  session: ClassSession;
  index: number;
};

export function LessonItem({ session, index }: LessonItemProps) {
  return (
    <Animated.View
      entering={enterUp(index)}
      style={[styles.row, index > 0 && styles.spacing]}>
      <Box borderColor="bulletBorder" style={styles.bullet} />
      <Box marginLeft="sm">
        <Text variant="caption">
          {session.startTime} - {session.endTime}
        </Text>
        <Text variant="bodySemiBold" marginTop="s">
          {session.subject}
        </Text>
      </Box>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row' },
  spacing: { marginTop: theme.spacing.ml },
  bullet: {
    width: 6,
    height: 6,
    borderWidth: 1,
    borderRadius: 10,
    // Design-specified offset so the hollow bullet aligns with the time text.
    marginTop: 5,
  },
});
