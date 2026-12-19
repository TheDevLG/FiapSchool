import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, TextInput } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Box, Text, theme } from '@/presentation/theme';
import type { Theme } from '@/presentation/theme';

const REVEAL_DURATION = 700;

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
    const [revealLast, setRevealLast] = useState(false);
    const revealTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    const isFilled = value.length > 0;

    useEffect(
      () => () => {
        if (revealTimer.current) {
          clearTimeout(revealTimer.current);
        }
      },
      [],
    );

    const stopReveal = () => {
      if (revealTimer.current) {
        clearTimeout(revealTimer.current);
        revealTimer.current = null;
      }
      setRevealLast(false);
    };

    // The field shows asterisks, so only the newly typed tail is a real
    // character; a shorter string means a deletion. A new character is revealed
    // briefly before masking, so the transition reads as intentional; deleting
    // or leaving the field masks at once.
    const handleChange = (next: string) => {
      if (!mask) {
        onChangeText(next);
        return;
      }
      if (next.length > value.length) {
        onChangeText(value + next.slice(value.length));
        if (revealTimer.current) {
          clearTimeout(revealTimer.current);
        }
        setRevealLast(true);
        revealTimer.current = setTimeout(
          () => setRevealLast(false),
          REVEAL_DURATION,
        );
      } else {
        onChangeText(value.slice(0, next.length));
        stopReveal();
      }
    };

    const maskedValue =
      revealLast && value.length > 0
        ? `${'*'.repeat(value.length - 1)}${value[value.length - 1]}`
        : '*'.repeat(value.length);
    const displayedValue = mask ? maskedValue : value;

    return (
      <Box>
        <Text variant="fieldLabel" textAlign="center">
          {label}
        </Text>
        {/* The input's own text is transparent and a Text mirror renders the
            masked value on top, so the native field never paints a real
            character — not even for a frame while masking catches up. */}
        <Box style={styles.field}>
          <Text
            style={[styles.text, { color: appTheme.colors.textPrimary }]}
            numberOfLines={1}>
            {displayedValue}
          </Text>
          <TextInput
            ref={ref}
            value={displayedValue}
            onChangeText={handleChange}
            keyboardType={keyboardType}
            maxLength={maxLength}
            returnKeyType={returnKeyType}
            onSubmitEditing={onSubmitEditing}
            onBlur={stopReveal}
            submitBehavior={keepKeyboardOnSubmit ? 'submit' : 'blurAndSubmit'}
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="off"
            spellCheck={false}
            textAlign="center"
            selectionColor={appTheme.colors.primary}
            style={[StyleSheet.absoluteFill, styles.text, styles.hiddenText]}
          />
        </Box>
        <Box height={1} backgroundColor={isFilled ? 'textPrimary' : 'inputLine'} />
      </Box>
    );
  },
);

const styles = StyleSheet.create({
  field: {
    height: 44,
    marginTop: 25,
    marginBottom: theme.spacing.s,
    justifyContent: 'center',
  },
  text: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 32,
    lineHeight: 39,
    paddingVertical: 0,
    textAlign: 'center',
    textAlignVertical: 'center',
  },
  hiddenText: {
    color: 'transparent',
  },
});
