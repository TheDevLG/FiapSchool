import React from 'react';
import { StyleSheet, TextInput } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Box, Text, theme } from '@/presentation/theme';
import type { Theme } from '@/presentation/theme';

type LabeledFieldProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  mask?: boolean;
  keyboardType?: 'default' | 'number-pad';
  maxLength?: number;
  returnKeyType?: 'next' | 'done';
  onSubmitEditing?: () => void;
  keepKeyboardOnSubmit?: boolean;
};

export const LabeledField = React.forwardRef<
  React.ComponentRef<typeof TextInput>,
  LabeledFieldProps
>(
  function LabeledFieldInput(
    {
      label,
      value,
      onChangeText,
      mask = false,
      keyboardType = 'default',
      maxLength,
      returnKeyType,
      onSubmitEditing,
      keepKeyboardOnSubmit = false,
    },
    ref,
  ) {
    const appTheme = useTheme<Theme>();
    const isFilled = value.length > 0;
    const displayedValue = mask ? '*'.repeat(value.length) : value;

    // The field shows asterisks, so only the newly typed tail is a real
    // character; a shorter string means a deletion.
    const handleChange = (next: string) => {
      if (!mask) {
        onChangeText(next);
        return;
      }
      if (next.length > value.length) {
        onChangeText(value + next.slice(value.length));
      } else {
        onChangeText(value.slice(0, next.length));
      }
    };

    return (
      <Box>
        <Text variant="fieldLabel" textAlign="center">
          {label}
        </Text>
        <TextInput
          ref={ref}
          value={displayedValue}
          onChangeText={handleChange}
          keyboardType={keyboardType}
          maxLength={maxLength}
          returnKeyType={returnKeyType}
          onSubmitEditing={onSubmitEditing}
          submitBehavior={keepKeyboardOnSubmit ? 'submit' : 'blurAndSubmit'}
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="off"
          spellCheck={false}
          textAlign="center"
          selectionColor={appTheme.colors.primary}
          style={[styles.input, { color: appTheme.colors.textPrimary }]}
        />
        <Box height={1} backgroundColor={isFilled ? 'textPrimary' : 'inputLine'} />
      </Box>
    );
  },
);

const styles = StyleSheet.create({
  input: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 32,
    lineHeight: 39,
    height: 44,
    paddingVertical: 0,
    marginTop: 25,
    marginBottom: theme.spacing.s,
  },
});
