import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import {
  AsyncContent,
  Dropdown,
  Header,
  Screen,
} from '@/presentation/components';
import { useConfirmExitOnBack } from '@/presentation/hooks';
import { Box, Text, enterUp, theme } from '@/presentation/theme';
import type { RootStackParamList } from '@/presentation/navigation/types';
import { strings } from '@/shared/strings/pt-BR';

import { EmptyDay } from './EmptyDay';
import { LessonItem } from './LessonItem';
import { useScheduleView } from './useScheduleView';

export function ClassesScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { status, retry, dayOptions, selectedDate, selectDate, classes } =
    useScheduleView();

  // The schedule is the back-stop tab: a hardware back here would quit the app.
  useConfirmExitOnBack();

  const hasClasses = classes.length > 0;

  return (
    <Screen edges={['top']}>
      <Header onSwitchProfile={() => navigation.navigate('StudentPicker')} />

      <Animated.View entering={enterUp(0)}>
        <Text variant="screenTitle" textAlign="center" style={styles.title}>
          {strings.tabs.schedule}
        </Text>
      </Animated.View>

      <Box flex={1} style={styles.content}>
        <AsyncContent status={status} onRetry={retry}>
          <Animated.View entering={enterUp(1)} style={styles.dropdownLayer}>
            <Dropdown
              options={dayOptions}
              selectedKey={selectedDate}
              onSelect={selectDate}
            />
          </Animated.View>

          {hasClasses ? (
            <ScrollView
              style={styles.list}
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}>
              {classes.map((session, index) => (
                <LessonItem
                  key={`${session.startTime}-${session.subject}-${index}`}
                  session={session}
                  index={index}
                />
              ))}
            </ScrollView>
          ) : (
            <Animated.View entering={enterUp(2)}>
              <EmptyDay />
            </Animated.View>
          )}
        </AsyncContent>
      </Box>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { marginTop: 64 },
  content: { marginHorizontal: theme.spacing.xl, marginTop: theme.spacing.ml },
  // The entering-animation wrapper must out-rank the list so the dropdown's
  // overlay panel floats above it (zIndex only orders siblings of one parent).
  dropdownLayer: { zIndex: theme.zIndices.overlay },
  list: { flex: 1, marginTop: theme.spacing.xl, marginLeft: theme.spacing.ml },
  listContent: { paddingBottom: theme.spacing.xl },
});
