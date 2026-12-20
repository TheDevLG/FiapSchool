import { useEffect, useMemo, useState } from 'react';

import type { DropdownOption } from '@/presentation/components';
import {
  fetchSchedule,
  selectScheduleState,
  selectSelectedStudent,
  useAppDispatch,
  useAppSelector,
  type AsyncStatus,
} from '@/presentation/store';
import type { ClassSession } from '@/domain/entities';
import { formatScheduleDate, isMonday } from '@/shared/utils/date';

type ScheduleView = {
  status: AsyncStatus;
  retry: () => void;
  dayOptions: DropdownOption[];
  selectedDate: string;
  selectDate: (date: string) => void;
  classes: ClassSession[];
};

export function useScheduleView(): ScheduleView {
  const dispatch = useAppDispatch();
  const student = useAppSelector(selectSelectedStudent);
  const { status, data: schedule } = useAppSelector(selectScheduleState);

  const studentRm = student?.rm ?? null;

  const [selectedDate, setSelectedDate] = useState('');

  useEffect(() => {
    if (studentRm !== null) {
      dispatch(fetchSchedule(studentRm));
      // A new student's schedule has different days; fall back to the default.
      setSelectedDate('');
    }
  }, [dispatch, studentRm]);

  const dayOptions = useMemo<DropdownOption[]>(
    () =>
      schedule.map(day => ({
        key: day.date,
        label: formatScheduleDate(day.date),
      })),
    [schedule],
  );

  // The agenda opens on Monday by default (falls back to the first day).
  const defaultDate =
    schedule.find(day => isMonday(day.date))?.date ?? schedule[0]?.date ?? '';

  const selectedDay =
    schedule.find(day => day.date === selectedDate) ??
    schedule.find(day => day.date === defaultDate);

  return {
    status,
    retry: () => {
      if (studentRm !== null) {
        dispatch(fetchSchedule(studentRm));
      }
    },
    dayOptions,
    selectedDate: selectedDay?.date ?? '',
    selectDate: setSelectedDate,
    classes: selectedDay?.classes ?? [],
  };
}
