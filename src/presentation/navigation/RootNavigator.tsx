import React from 'react';
import {
  DarkTheme,
  NavigationContainer,
  type Theme as NavigationTheme,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { theme } from '@/presentation/theme';
import { LoginScreen } from '@/presentation/features/auth';
import { NoStudentsScreen } from '@/presentation/features/no-students';
import { StudentPickerScreen } from '@/presentation/features/student-picker';
import {
  selectHasSelectedStudent,
  selectHasStudents,
  selectIsAuthenticated,
  useAppSelector,
} from '@/presentation/store';

import { AppTabs } from './AppTabs';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const navigationTheme: NavigationTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: theme.colors.background,
    card: theme.colors.background,
    border: theme.colors.background,
    primary: theme.colors.primary,
    text: theme.colors.textPrimary,
  },
};

export function RootNavigator() {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const hasStudents = useAppSelector(selectHasStudents);
  const hasSelectedStudent = useAppSelector(selectHasSelectedStudent);

  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isAuthenticated ? (
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : !hasStudents ? (
          <Stack.Screen name="NoStudents" component={NoStudentsScreen} />
        ) : !hasSelectedStudent ? (
          // More than one student and none chosen yet: force the picker first. A
          // distinct route name lets the stack move to MainTabs once one is chosen.
          <Stack.Screen name="SelectStudent" component={StudentPickerScreen} />
        ) : (
          <Stack.Group>
            <Stack.Screen name="MainTabs" component={AppTabs} />
            <Stack.Screen
              name="StudentPicker"
              component={StudentPickerScreen}
              options={{ presentation: 'modal' }}
            />
          </Stack.Group>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
