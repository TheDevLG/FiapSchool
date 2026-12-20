import { useEffect, useMemo } from 'react';

import type { DropdownOption } from '@/presentation/components';
import {
  fetchReportCards,
  selectReportState,
  selectSelectedStudent,
  selectSelectedYear,
  setSelectedYear,
  useAppDispatch,
  useAppSelector,
  type AsyncStatus,
} from '@/presentation/store';
import type { Term } from '@/domain/entities';

type ReportView = {
  status: AsyncStatus;
  retry: () => void;
  yearOptions: DropdownOption[];
  selectedYear: string;
  selectYear: (year: string) => void;
  terms: Term[];
};

export function useReportView(): ReportView {
  const dispatch = useAppDispatch();
  const student = useAppSelector(selectSelectedStudent);
  const storedYear = useAppSelector(selectSelectedYear);
  const { status, data: reportCards } = useAppSelector(selectReportState);

  const studentRm = student?.rm ?? null;

  useEffect(() => {
    if (studentRm !== null) {
      dispatch(fetchReportCards(studentRm));
    }
  }, [dispatch, studentRm]);

  const yearOptions = useMemo<DropdownOption[]>(
    () =>
      reportCards.map(card => ({
        key: card.year,
        label: `${card.className} - ${card.year}`,
      })),
    [reportCards],
  );

  // Defaults to the most recent report card until a year is picked.
  const selectedCard =
    reportCards.find(card => card.year === storedYear) ?? reportCards[0];

  return {
    status,
    retry: () => {
      if (studentRm !== null) {
        dispatch(fetchReportCards(studentRm));
      }
    },
    yearOptions,
    selectedYear: selectedCard?.year ?? '',
    selectYear: year => dispatch(setSelectedYear(year)),
    terms: selectedCard?.terms ?? [],
  };
}
