import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';

import type { ReportCard } from '@/domain/entities';

import { useReportView } from './useReportView';

const mockDispatch = jest.fn();
let mockStudent: { rm: number } | null = null;
let mockStoredYear: string = '';
let mockReportState: { status: string; data: ReportCard[] } = {
  status: 'idle',
  data: [],
};

jest.mock('@/presentation/store', () => {
  const selectSelectedStudent = () => undefined;
  const selectSelectedYear = () => undefined;
  const selectReportState = () => undefined;
  return {
    __esModule: true,
    useAppDispatch: () => mockDispatch,
    useAppSelector: (selector: unknown) => {
      if (selector === selectSelectedStudent) return mockStudent;
      if (selector === selectSelectedYear) return mockStoredYear;
      return mockReportState;
    },
    selectSelectedStudent,
    selectSelectedYear,
    selectReportState,
    fetchReportCards: (studentRm: number) => ({
      type: 'studentData/fetchReportCards',
      payload: studentRm,
    }),
    setSelectedYear: (year: string) => ({
      type: 'student/setSelectedYear',
      payload: year,
    }),
  };
});

type HookValue = ReturnType<typeof useReportView>;

const card2025: ReportCard = {
  year: '2025',
  className: '7º Ano',
  terms: [{ number: 1, subjects: [] }],
};
const card2024: ReportCard = {
  year: '2024',
  className: '6º Ano',
  terms: [{ number: 2, subjects: [] }],
};

let renderer: TestRenderer.ReactTestRenderer | null = null;

function render(): { current: HookValue } {
  const ref: { current: HookValue | null } = { current: null };
  function Harness() {
    ref.current = useReportView();
    return null;
  }
  act(() => {
    renderer = TestRenderer.create(React.createElement(Harness));
  });
  return ref as { current: HookValue };
}

beforeEach(() => {
  mockDispatch.mockClear();
  mockStudent = null;
  mockStoredYear = '';
  mockReportState = { status: 'idle', data: [] };
});

afterEach(() => {
  act(() => renderer?.unmount());
  renderer = null;
});

describe('useReportView', () => {
  it('fetches report cards and defaults to the most recent card', () => {
    mockStudent = { rm: 12567 };
    mockReportState = { status: 'success', data: [card2025, card2024] };

    const view = render();

    expect(mockDispatch).toHaveBeenCalledWith({
      type: 'studentData/fetchReportCards',
      payload: 12567,
    });
    expect(view.current.yearOptions.map(option => option.label)).toEqual([
      '7º Ano - 2025',
      '6º Ano - 2024',
    ]);
    expect(view.current.selectedYear).toBe('2025');
    expect(view.current.terms).toEqual(card2025.terms);
  });

  it('honors the stored year when one is already selected', () => {
    mockStudent = { rm: 1 };
    mockStoredYear = '2024';
    mockReportState = { status: 'success', data: [card2025, card2024] };

    const view = render();

    expect(view.current.selectedYear).toBe('2024');
    expect(view.current.terms).toEqual(card2024.terms);
  });

  it('dispatches a year change and refetches on retry', () => {
    mockStudent = { rm: 7 };
    mockReportState = { status: 'success', data: [card2025, card2024] };

    const view = render();
    mockDispatch.mockClear();

    act(() => view.current.selectYear('2024'));
    expect(mockDispatch).toHaveBeenCalledWith({
      type: 'student/setSelectedYear',
      payload: '2024',
    });

    act(() => view.current.retry());
    expect(mockDispatch).toHaveBeenCalledWith({
      type: 'studentData/fetchReportCards',
      payload: 7,
    });
  });

  it('dispatches nothing and stays empty without a selected student', () => {
    const view = render();

    expect(mockDispatch).not.toHaveBeenCalled();
    expect(view.current.yearOptions).toEqual([]);
    expect(view.current.selectedYear).toBe('');
    expect(view.current.terms).toEqual([]);

    act(() => view.current.retry());
    expect(mockDispatch).not.toHaveBeenCalled();
  });
});
