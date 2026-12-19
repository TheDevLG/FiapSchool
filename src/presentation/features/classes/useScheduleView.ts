import { useMemo, useState } from 'react';

import type { DropdownOption } from '@/presentation/components';
import { selectSelectedStudent, useAppSelector } from '@/presentation/store';
import type { ClassSession } from '@/domain/entities';
import { formatScheduleDate, isMonday } from '@/shared/utils/date';

type ScheduleView = {
  dayOptions: DropdownOption[];
  selectedDate: string;
  selectDate: (date: string) => void;
  classes: ClassSession[];
};

export function useScheduleView(): ScheduleView {
  const student = useAppSelector(selectSelectedStudent);
  const schedule = useMemo(() => student?.schedule ?? [], [student]);

  const dayOptions = useMemo<DropdownOption[]>(
    () =>
      schedule.map((day) => ({
        key: day.date,
        label: formatScheduleDate(day.date),
      })),
    [schedule],
  );

  // The agenda opens on Monday by default (falls back to the first day).
  const defaultDate =
    schedule.find((day) => isMonday(day.date))?.date ??
    schedule[0]?.date ??
    '';

  const [selectedDate, setSelectedDate] = useState(defaultDate);

  const selectedDay =
    schedule.find((day) => day.date === selectedDate) ??
    schedule.find((day) => day.date === defaultDate);

  return {
    dayOptions,
    selectedDate: selectedDay?.date ?? '',
    selectDate: setSelectedDate,
    classes: selectedDay?.classes ?? [],
  };
}
