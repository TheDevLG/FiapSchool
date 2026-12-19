import { useMemo } from 'react';

import type { DropdownOption } from '@/presentation/components';
import {
  selectSelectedStudent,
  selectSelectedYear,
  setSelectedYear,
  useAppDispatch,
  useAppSelector,
} from '@/presentation/store';
import type { Term } from '@/domain/entities';

type ReportView = {
  yearOptions: DropdownOption[];
  selectedYear: string;
  selectYear: (year: string) => void;
  terms: Term[];
};

export function useReportView(): ReportView {
  const dispatch = useAppDispatch();
  const student = useAppSelector(selectSelectedStudent);
  const storedYear = useAppSelector(selectSelectedYear);

  const reportCards = useMemo(() => student?.reportCards ?? [], [student]);

  const yearOptions = useMemo<DropdownOption[]>(
    () =>
      reportCards.map((card) => ({
        key: card.year,
        label: `${card.className} - ${card.year}`,
      })),
    [reportCards],
  );

  // Defaults to the most recent report card until a year is picked.
  const selectedCard =
    reportCards.find((card) => card.year === storedYear) ?? reportCards[0];

  return {
    yearOptions,
    selectedYear: selectedCard?.year ?? '',
    selectYear: (year) => dispatch(setSelectedYear(year)),
    terms: selectedCard?.terms ?? [],
  };
}
