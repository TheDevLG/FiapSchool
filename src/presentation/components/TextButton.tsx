import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { Box, Text } from '@/presentation/theme';
import type { Theme } from '@/presentation/theme';

import { Icon, type IconName } from './Icon';

type TextButtonProps = {
  label: string;
  onPress: () => void;
  variant?: Exclude<keyof Theme['textVariants'], 'defaults'>;
  color?: keyof Theme['colors'];
  icon?: IconName;
  iconSize?: number;
  gap?: number;
  accessibilityLabel?: string;
};

export function TextButton({
  label,
  onPress,
  variant = 'caption',
  color = 'primary',
  icon,
  iconSize = 10,
  gap = 4,
  accessibilityLabel,
}: TextButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      hitSlop={8}>
      <Box flexDirection="row" alignItems="center">
        <Text variant={variant} color={color}>
          {label}
        </Text>
        {icon ? (
          <Box style={StyleSheet.flatten({ marginLeft: gap })}>
            <Icon name={icon} size={iconSize} color={color} />
          </Box>
        ) : null}
      </Box>
    </Pressable>
  );
}
