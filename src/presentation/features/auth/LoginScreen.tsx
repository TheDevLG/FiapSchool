import React, { useEffect, useRef, useState } from 'react';
import { Animated, Image, StyleSheet, TextInput, View } from 'react-native';
import Reanimated from 'react-native-reanimated';

import { Button, Screen } from '@/presentation/components';
import { useConfirmExitOnBack, useKeyboardLift } from '@/presentation/hooks';
import { Text, enterDown, enterUp, exitUp, theme } from '@/presentation/theme';
import {
  login,
  resetStatus,
  selectAuthStatus,
  useAppDispatch,
  useAppSelector,
} from '@/presentation/store';
import { formatCpf, isValidCpf } from '@/shared/utils/cpf';
import { strings } from '@/shared/strings/pt-BR';

import logoImage from '@/assets/images/logo.png';

import { LabeledField } from './LabeledField';

const CPF_MASK_LENGTH = 14; // XXX.XXX.XXX-XX
const ERROR_BLOCK_HEIGHT = 90;

export function LoginScreen() {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectAuthStatus);

  useConfirmExitOnBack();

  const [cpf, setCpf] = useState('');
  const [password, setPassword] = useState('');

  const passwordRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  // Clear a stale/persisted error when the screen opens.
  useEffect(() => {
    dispatch(resetStatus());
  }, [dispatch]);

  // Only flag an invalid CPF once it is fully typed, to avoid nagging mid-entry.
  const cpfComplete = cpf.length === CPF_MASK_LENGTH;
  const cpfFormatError = cpfComplete && !isValidCpf(cpf);
  const errorMessage = cpfFormatError
    ? strings.login.invalidCpf
    : status === 'error'
    ? strings.login.invalidCredentials
    : null;
  const canSubmit = isValidCpf(cpf) && password.length > 0;

  // Only the CPF-format error reserves lift: it appears while the keyboard
  // stays open, so the content must rise to keep it visible. The credentials
  // error appears on submit, which dismisses the keyboard and frees that space.
  const { translateY, fieldRef, onFieldLayout } = useKeyboardLift({
    extraBottomSpace: cpfFormatError ? ERROR_BLOCK_HEIGHT : 0,
  });

  const clearErrorOnEdit = () => {
    if (status === 'error') {
      dispatch(resetStatus());
    }
  };

  const handleChangeCpf = (text: string) => {
    setCpf(formatCpf(text));
    clearErrorOnEdit();
  };

  const handleChangePassword = (text: string) => {
    setPassword(text);
    clearErrorOnEdit();
  };

  const handleSubmit = () => {
    if (!canSubmit) {
      return;
    }
    dispatch(login({ cpf, password }));
  };

  return (
    <Screen edges={['top', 'bottom']}>
      <Animated.View style={[styles.flex, { transform: [{ translateY }] }]}>
        <Reanimated.View entering={enterDown(0)}>
          <Image source={logoImage} style={styles.logo} resizeMode="contain" />
        </Reanimated.View>

        <Reanimated.View entering={enterUp(1)} style={styles.fieldsArea}>
          <LabeledField
            label={strings.login.cpfLabel}
            value={cpf}
            onChangeText={handleChangeCpf}
            keyboardType="number-pad"
            maxLength={CPF_MASK_LENGTH}
            returnKeyType="next"
            keepKeyboardOnSubmit
            onSubmitEditing={() => passwordRef.current?.focus()}
          />

          <View
            ref={fieldRef}
            onLayout={onFieldLayout}
            style={styles.secondField}>
            <LabeledField
              ref={passwordRef}
              label={strings.login.passwordLabel}
              value={password}
              onChangeText={handleChangePassword}
              mask
              returnKeyType="done"
              onSubmitEditing={handleSubmit}
            />
          </View>

          {errorMessage ? (
            // The credentials error clears while it sits behind the keyboard, so
            // easing its exit would only flash a sliver above the keyboard. Only
            // the CPF error, which is lifted into view, is worth animating out.
            <Reanimated.View
              entering={enterDown(0)}
              exiting={cpfFormatError ? exitUp() : undefined}>
              <Text
                variant="bodyMedium"
                color="primary"
                textAlign="center"
                style={styles.error}>
                {errorMessage}
              </Text>
            </Reanimated.View>
          ) : null}
        </Reanimated.View>
      </Animated.View>

      <Reanimated.View entering={enterUp(2)}>
        <Button
          label={strings.login.submit}
          onPress={handleSubmit}
          disabled={!canSubmit}
          loading={status === 'loading'}
        />
      </Reanimated.View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  logo: {
    width: 306,
    height: 49,
    alignSelf: 'center',
    marginTop: 100,
  },
  fieldsArea: {
    marginHorizontal: 48,
    marginTop: 80,
  },
  secondField: {
    marginTop: 40,
  },
  error: {
    marginTop: theme.spacing.xxl,
  },
});
