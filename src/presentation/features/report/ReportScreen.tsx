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
import { Box, Text, enterUp, theme } from '@/presentation/theme';
import type { RootStackParamList } from '@/presentation/navigation/types';
import { strings } from '@/shared/strings/pt-BR';

import { TermAccordion } from './TermAccordion';
import { useReportView } from './useReportView';

export function ReportScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { status, retry, yearOptions, selectedYear, selectYear, terms } =
    useReportView();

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
            style={styles.terms}
            contentContainerStyle={styles.termsContent}
            showsVerticalScrollIndicator={false}>
            {terms.map((term, index) => (
              <TermAccordion key={term.number} term={term} index={index} />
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
