import React from 'react';
import { ActivityIndicator, Pressable } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Box, Text } from '@/presentation/theme';
import type { Theme } from '@/presentation/theme';

type ButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
};

export function Button({
  label,
  onPress,
  disabled = false,
  loading = false,
}: ButtonProps) {
  const theme = useTheme<Theme>();
  const isInteractive = !disabled && !loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={!isInteractive}
      accessibilityRole="button"
      accessibilityState={{ disabled: !isInteractive, busy: loading }}>
      <Box
        backgroundColor="primary"
        height={60}
        alignItems="center"
        justifyContent="center">
        {loading ? (
          <ActivityIndicator color={theme.colors.textOnPrimary} />
        ) : (
          <Text
            variant="button"
            color={disabled ? 'textOnPrimaryDisabled' : 'textOnPrimary'}>
            {label}
          </Text>
        )}
      </Box>
    </Pressable>
  );
}
