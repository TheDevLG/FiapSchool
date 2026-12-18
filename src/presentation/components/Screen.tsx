import React from 'react';
import { StatusBar, StyleSheet } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { Box } from '@/presentation/theme';

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
});

type ScreenProps = {
  children: React.ReactNode;
  edges?: readonly Edge[];
};

// The design draws no status bar, so we add the device insets ourselves
// (see inconsistencias.json).
export function Screen({ children, edges = ['top', 'bottom'] }: ScreenProps) {
  return (
    <Box flex={1} backgroundColor="background">
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safeArea} edges={edges}>
        {children}
      </SafeAreaView>
    </Box>
  );
}
