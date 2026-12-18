import React from 'react';
import { useTheme } from '@shopify/restyle';

import type { Theme } from '@/presentation/theme';

import CalendarIcon from './icons/calendar.svg';
import ChevronDownIcon from './icons/chevron-down.svg';
import CloseIcon from './icons/close.svg';
import LogoutIcon from './icons/logout.svg';
import ReportIcon from './icons/report.svg';

const ICONS = {
  calendar: CalendarIcon,
  report: ReportIcon,
  'chevron-down': ChevronDownIcon,
  close: CloseIcon,
  logout: LogoutIcon,
} as const;

export type IconName = keyof typeof ICONS;

type IconProps = {
  name: IconName;
  size?: number;
  color?: keyof Theme['colors'];
};

// Icons are authored with currentColor, so the theme key drives the colour.
export function Icon({ name, size = 24, color = 'primary' }: IconProps) {
  const theme = useTheme<Theme>();
  const SvgIcon = ICONS[name];

  return <SvgIcon width={size} height={size} color={theme.colors[color]} />;
}
