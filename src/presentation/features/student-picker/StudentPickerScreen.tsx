import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';

import { Screen, TextButton } from '@/presentation/components';
import { useConfirmExitOnBack } from '@/presentation/hooks';
import { Box, Text, enterUp, theme } from '@/presentation/theme';
import type { Student } from '@/domain';
import {
  selectGuardian,
  selectHasSelectedStudent,
  selectSelectedStudent,
  setSelectedStudent,
  useAppDispatch,
  useAppSelector,
} from '@/presentation/store';
import { strings } from '@/shared/strings/pt-BR';

type StudentCardProps = {
  student: Student;
  selected: boolean;
  onPress: () => void;
  isFirst: boolean;
};

function StudentCard({
  student,
  selected,
  onPress,
  isFirst,
}: StudentCardProps) {
  const info = strings.common.studentInfo(
    student.className,
    student.rm,
    student.period,
  );
  const fullName = `${student.firstName} ${student.lastName}`.toUpperCase();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      style={isFirst ? undefined : styles.cardSpacing}>
      <Box
        backgroundColor="surfaceElevated"
        borderRadius="card"
        height={90}
        padding="ml"
        justifyContent="center"
        borderColor="primary"
        borderWidth={selected ? 1 : 0}>
        <Text variant="bodyMedium">{fullName}</Text>
        <Text variant="body" style={styles.cardInfo}>
          {info}
        </Text>
      </Box>
    </Pressable>
  );
}

export function StudentPickerScreen() {
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  const guardian = useAppSelector(selectGuardian);
  const selectedStudent = useAppSelector(selectSelectedStudent);
  const hasSelection = useAppSelector(selectHasSelectedStudent);
  const students = guardian?.students ?? [];

  // Shown as a modal over the tabs (dismissable) or as the forced first screen
  // when a multi-student guardian hasn't chosen yet (nothing to go back to).
  const canDismiss = navigation.canGoBack();

  // Only the forced screen is an app-exit point; the modal dismisses on back.
  useConfirmExitOnBack(!canDismiss);

  const choose = (rm: number) => {
    dispatch(setSelectedStudent(rm));
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  return (
    <Screen edges={['top', 'bottom']}>
      <Box alignItems="flex-end" paddingRight="ml" paddingTop="s">
        {canDismiss ? (
          <TextButton
            label={strings.studentPicker.close}
            onPress={() => navigation.goBack()}
            variant="bodyBold"
            icon="close"
            iconSize={24}
            gap={8}
          />
        ) : null}
      </Box>

      <Box flex={1} justifyContent="center" paddingHorizontal="ml">
        <Animated.View entering={enterUp(0)}>
          <Text variant="greeting" textAlign="center">
            {strings.studentPicker.title}
          </Text>
        </Animated.View>

        <Box style={styles.cards}>
          {students.map((student, index) => (
            <Animated.View key={student.rm} entering={enterUp(index + 1)}>
              <StudentCard
                student={student}
                selected={hasSelection && student.rm === selectedStudent?.rm}
                onPress={() => choose(student.rm)}
                isFirst={index === 0}
              />
            </Animated.View>
          ))}
        </Box>
      </Box>
    </Screen>
  );
}

const styles = StyleSheet.create({
  cards: { marginTop: 64 },
  cardSpacing: { marginTop: theme.spacing.ml },
  cardInfo: { marginTop: 18 },
});
