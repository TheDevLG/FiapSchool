import { useCallback, useRef } from 'react';
import { BackHandler, Platform, ToastAndroid } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import { strings } from '@/shared/strings/pt-BR';

// A second back press is only treated as "exit" if it lands within this window.
const CONFIRM_WINDOW_MS = 2000;

// Turns a hardware back that would quit the app into a two-step confirmation:
// the first press shows a hint, a second press within the window lets it exit.
// Only meaningful on Android (iOS has no hardware back), and only on screens
// where back already exits the app — elsewhere navigation should handle it.
export function useConfirmExitOnBack(enabled = true) {
  const lastPressRef = useRef(0);

  useFocusEffect(
    useCallback(() => {
      if (Platform.OS !== 'android' || !enabled) {
        return undefined;
      }

      const onBackPress = () => {
        const now = Date.now();
        if (now - lastPressRef.current < CONFIRM_WINDOW_MS) {
          return false;
        }
        lastPressRef.current = now;
        ToastAndroid.show(strings.common.exitHint, ToastAndroid.SHORT);
        return true;
      };

      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress,
      );
      return () => subscription.remove();
    }, [enabled]),
  );
}
