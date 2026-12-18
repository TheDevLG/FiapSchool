import React from 'react';
import { StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { Header, Screen } from '@/presentation/components';
import { Text } from '@/presentation/theme';
import type { RootStackParamList } from '@/presentation/navigation/types';
import { strings } from '@/shared/strings/pt-BR';

export function ClassesScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <Screen edges={['top']}>
      <Header onSwitchProfile={() => navigation.navigate('StudentPicker')} />
      <Text variant="screenTitle" textAlign="center" style={styles.title}>
        {strings.tabs.schedule}
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { marginTop: 64 },
});
