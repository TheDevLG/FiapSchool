import React from 'react';
import {
  createBottomTabNavigator,
  type BottomTabBarProps,
} from '@react-navigation/bottom-tabs';

import { ClassesScreen } from '@/presentation/features/classes';
import { ReportScreen } from '@/presentation/features/report';

import { CustomTabBar } from './CustomTabBar';
import type { MainTabsParamList } from './types';

const Tab = createBottomTabNavigator<MainTabsParamList>();

// `tabBar` is invoked as a render function; returning the element here keeps
// CustomTabBar a real component (its hooks run in a render phase).
const renderTabBar = (props: BottomTabBarProps) => <CustomTabBar {...props} />;

export function AppTabs() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={renderTabBar}>
      <Tab.Screen name="Schedule" component={ClassesScreen} />
      <Tab.Screen name="Report" component={ReportScreen} />
    </Tab.Navigator>
  );
}
