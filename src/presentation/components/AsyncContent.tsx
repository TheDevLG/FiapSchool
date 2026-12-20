import React, { type ReactNode } from 'react';
import { ActivityIndicator, Pressable, StyleSheet } from 'react-native';

import { Box, Text, theme } from '@/presentation/theme';
import type { AsyncStatus } from '@/presentation/store';
import { strings } from '@/shared/strings/pt-BR';

type AsyncContentProps = {
  status: AsyncStatus;
  onRetry: () => void;
  children: ReactNode;
};

export function AsyncContent({ status, onRetry, children }: AsyncContentProps) {
  if (status === 'error') {
    return (
      <Box flex={1} style={styles.centered}>
        <Text variant="bodyMedium" color="primary" textAlign="center">
          {strings.common.loadError}
        </Text>
        <Pressable
          onPress={onRetry}
          hitSlop={theme.spacing.ml}
          style={styles.retry}>
          <Text variant="bodyBold" color="primary">
            {strings.common.retry}
          </Text>
        </Pressable>
      </Box>
    );
  }

  if (status !== 'success') {
    return (
      <Box flex={1} style={styles.centered}>
        <ActivityIndicator color={theme.colors.primary} />
      </Box>
    );
  }

  return <>{children}</>;
}

const styles = StyleSheet.create({
  centered: { justifyContent: 'center', alignItems: 'center' },
  retry: { marginTop: theme.spacing.ml },
});
