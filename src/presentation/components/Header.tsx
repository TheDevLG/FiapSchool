import React from 'react';
import { Image, StyleSheet } from 'react-native';

import { Box, Text, theme } from '@/presentation/theme';
import {
  logout,
  selectGuardian,
  selectHasMultipleStudents,
  selectSelectedStudent,
  useAppDispatch,
  useAppSelector,
} from '@/presentation/store';
import { strings } from '@/shared/strings/pt-BR';

import logoImage from '@/assets/images/logo.png';

import { TextButton } from './TextButton';

type HeaderProps = {
  onSwitchProfile: () => void;
};

export function Header({ onSwitchProfile }: HeaderProps) {
  const dispatch = useAppDispatch();
  const guardian = useAppSelector(selectGuardian);
  const student = useAppSelector(selectSelectedStudent);
  const hasMultipleStudents = useAppSelector(selectHasMultipleStudents);

  const studentInfo = student
    ? strings.common.studentInfo(student.className, student.rm, student.period)
    : '';

  return (
    <Box>
      <Box
        height={48}
        flexDirection="row"
        alignItems="center"
        justifyContent="space-between"
        paddingHorizontal="ml">
        <Image source={logoImage} style={styles.logo} resizeMode="contain" />
        <Box flexDirection="row" alignItems="center" style={styles.actions}>
          {hasMultipleStudents ? (
            <TextButton
              label={strings.common.switchProfile}
              onPress={onSwitchProfile}
            />
          ) : null}
          <TextButton
            label={strings.common.logout}
            onPress={() => dispatch(logout())}
            icon="logout"
            iconSize={10}
          />
        </Box>
      </Box>

      <Text variant="greeting" textAlign="center" marginTop="ml">
        {strings.common.greeting}{' '}
        <Text variant="greetingStrong">
          {guardian?.firstName.toUpperCase()}
        </Text>
      </Text>

      <Text variant="bodyMedium" textAlign="center" style={styles.studentName}>
        {student?.firstName.toUpperCase()}
      </Text>
      <Text variant="body" textAlign="center" marginTop="s">
        {studentInfo}
      </Text>
    </Box>
  );
}

const styles = StyleSheet.create({
  logo: { width: 100, height: 16 },
  actions: { gap: theme.spacing.xl },
  studentName: { marginTop: 36 },
});
