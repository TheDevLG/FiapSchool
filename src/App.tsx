import React, { useState } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from '@shopify/restyle';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { KeyboardProvider } from 'react-native-keyboard-controller';

import { theme } from '@/presentation/theme';
import { RootNavigator } from '@/presentation/navigation';
import { SplashScreen } from '@/presentation/features/splash';
import { persistor, store } from '@/presentation/store';

export default function App() {
  const [splashDone, setSplashDone] = useState(false);

  return (
    <GestureHandlerRootView style={styles.root}>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <KeyboardProvider>
            <SafeAreaProvider>
              <ThemeProvider theme={theme}>
                <RootNavigator />
                {splashDone ? null : (
                  <SplashScreen onFinish={() => setSplashDone(true)} />
                )}
              </ThemeProvider>
            </SafeAreaProvider>
          </KeyboardProvider>
        </PersistGate>
      </Provider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
