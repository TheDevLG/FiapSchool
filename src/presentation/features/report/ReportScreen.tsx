import React, { useEffect, useRef, useState } from 'react';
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
import { Box, Text, enterUp, theme } from '@/presentation/theme';
import type { RootStackParamList } from '@/presentation/navigation/types';
import { strings } from '@/shared/strings/pt-BR';

import { TermAccordion } from './TermAccordion';
import { useReportView } from './useReportView';

// Lets even the last term, collapsed, still scroll up to the top (~ a card's height).
const BOTTOM_FOCUS_RESERVE = 100;

export function ReportScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { status, retry, yearOptions, selectedYear, selectYear, terms } =
    useReportView();

  const scrollRef = useRef<React.ElementRef<typeof ScrollView>>(null);
  const [viewportHeight, setViewportHeight] = useState(0);

  // Switching the year swaps the whole term list; bring the scroll back to the
  // top so the new year starts at its first term, not a carried-over offset.
  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [selectedYear]);

  const focusTerm = (offsetY: number) => {
    scrollRef.current?.scrollTo({
      y: Math.max(offsetY - theme.spacing.s, 0),
      animated: true,
    });
  };

  return (
    <Screen edges={['top']}>
      <Header onSwitchProfile={() => navigation.navigate('StudentPicker')} />

      <Animated.View entering={enterUp(0)}>
        <Text variant="screenTitle" textAlign="center" style={styles.title}>
          {strings.tabs.report}
        </Text>
      </Animated.View>

      <Box flex={1} style={styles.content}>
        <AsyncContent status={status} onRetry={retry}>
          <Animated.View entering={enterUp(1)} style={styles.dropdownLayer}>
            <Dropdown
              options={yearOptions}
              selectedKey={selectedYear}
              onSelect={selectYear}
              paddingHorizontal="m"
            />
          </Animated.View>

          <ScrollView
            ref={scrollRef}
            onLayout={event =>
              setViewportHeight(event.nativeEvent.layout.height)
            }
            style={styles.terms}
            contentContainerStyle={[
              styles.termsContent,
              viewportHeight > 0 && {
                paddingBottom: Math.max(
                  theme.spacing.xl,
                  viewportHeight - BOTTOM_FOCUS_RESERVE,
                ),
              },
            ]}
            showsVerticalScrollIndicator={false}>
            {terms.map((term, index) => (
              // Year in the key remounts the accordions on year change, so an
              // open term does not stay open after switching years.
              <TermAccordion
                key={`${selectedYear}-${term.number}`}
                term={term}
                index={index}
                onFocus={focusTerm}
              />
            ))}
          </ScrollView>
        </AsyncContent>
      </Box>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { marginTop: 64 },
  content: { marginHorizontal: theme.spacing.ml, marginTop: theme.spacing.ml },
  // The entering-animation wrapper must out-rank the terms list so the year
  // dropdown's overlay panel floats above it (zIndex only orders siblings).
  dropdownLayer: { zIndex: theme.zIndices.overlay },
  terms: { flex: 1, marginTop: theme.spacing.ml },
  termsContent: { paddingBottom: theme.spacing.xl },
});
