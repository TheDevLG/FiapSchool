import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';

import { Box, Text } from '@/presentation/theme';
import { Icon, type IconName } from '@/presentation/components';
import { strings } from '@/shared/strings/pt-BR';

const TAB_META: Record<string, { icon: IconName; label: string }> = {
  Schedule: { icon: 'calendar', label: strings.tabs.schedule },
  Report: { icon: 'report', label: strings.tabs.report },
};

export function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <Box
      flexDirection="row"
      backgroundColor="surface"
      style={StyleSheet.flatten({ paddingBottom: insets.bottom })}>
      {state.routes.map((route, index) => {
        const meta = TAB_META[route.name];
        if (!meta) {
          return null;
        }

        const isFocused = state.index === index;
        const color = isFocused ? 'primary' : 'textPrimary';

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            accessibilityRole="button"
            accessibilityState={{ selected: isFocused }}
            accessibilityLabel={meta.label}
            style={styles.item}>
            <Box height={64} alignItems="center" justifyContent="center">
              <Icon name={meta.icon} size={24} color={color} />
              <Text variant="tabLabel" color={color} marginTop="xs">
                {meta.label}
              </Text>
            </Box>
          </Pressable>
        );
      })}
    </Box>
  );
}

const styles = StyleSheet.create({
  item: { flex: 1 },
});
