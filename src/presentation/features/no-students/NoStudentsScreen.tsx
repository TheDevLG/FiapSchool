import React from 'react';
import { Image, StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';

import { Screen, TextButton } from '@/presentation/components';
import { useConfirmExitOnBack } from '@/presentation/hooks';
import { Box, Text, enterDown, enterUp } from '@/presentation/theme';
import {
  logout,
  selectGuardian,
  useAppDispatch,
  useAppSelector,
} from '@/presentation/store';
import { strings } from '@/shared/strings/pt-BR';

import logoImage from '@/assets/images/logo.png';

export function NoStudentsScreen() {
  const dispatch = useAppDispatch();
  const guardian = useAppSelector(selectGuardian);

  useConfirmExitOnBack();

  return (
    <Screen edges={['top', 'bottom']}>
      <Box
        height={48}
        flexDirection="row"
        alignItems="center"
        justifyContent="space-between"
        paddingHorizontal="ml">
        <Image source={logoImage} style={styles.logo} resizeMode="contain" />
        <TextButton
          label={strings.common.logout}
          onPress={() => dispatch(logout())}
          icon="logout"
          iconSize={10}
        />
      </Box>

      <Animated.View entering={enterDown(0)}>
        <Text variant="greeting" textAlign="center" marginTop="ml">
          {strings.common.greeting}{' '}
          <Text variant="greetingStrong">
            {guardian?.firstName.toUpperCase()}
          </Text>
        </Text>
      </Animated.View>

      <Box
        flex={1}
        alignItems="center"
        justifyContent="center"
        paddingHorizontal="xl">
        <Animated.View entering={enterUp(1)}>
          <Text variant="screenTitle" textAlign="center">
            {strings.noStudents.title}
          </Text>
          <Text variant="body" textAlign="center" marginTop="ml">
            {strings.noStudents.message}
          </Text>
        </Animated.View>
      </Box>
    </Screen>
  );
}

const styles = StyleSheet.create({
  logo: { width: 100, height: 16 },
});
