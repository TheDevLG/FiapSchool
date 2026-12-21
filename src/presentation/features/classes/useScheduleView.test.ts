import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';

import type { ClassSession, ScheduleDay } from '@/domain/entities';

import { useScheduleView } from './useScheduleView';

const mockDispatch = jest.fn();
let mockStudent: { rm: number } | null = null;
let mockScheduleState: { status: string; data: ScheduleDay[] } = {
  status: 'idle',
  data: [],
};

jest.mock('@/presentation/store', () => {
  const selectSelectedStudent = () => undefined;
  const selectScheduleState = () => undefined;
  return {
    __esModule: true,
    useAppDispatch: () => mockDispatch,
    useAppSelector: (selector: unknown) =>
      selector === selectSelectedStudent ? mockStudent : mockScheduleState,
    selectSelectedStudent,
    selectScheduleState,
    fetchSchedule: (studentRm: number) => ({
      type: 'studentData/fetchSchedule',
      payload: studentRm,
    }),
  };
});

type HookValue = ReturnType<typeof useScheduleView>;

const mondayClass: ClassSession = {
  startTime: '08:00',
  endTime: '09:00',
  subject: 'Matemática',
};
const tuesdayClass: ClassSession = {
  startTime: '10:00',
  endTime: '11:00',
  subject: 'História',
};

let renderer: TestRenderer.ReactTestRenderer | null = null;

function render(): { current: HookValue } {
  const ref: { current: HookValue | null } = { current: null };
  function Harness() {
    ref.current = useScheduleView();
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
  mockScheduleState = { status: 'idle', data: [] };
});

afterEach(() => {
  act(() => renderer?.unmount());
  renderer = null;
});

describe('useScheduleView', () => {
  it('fetches the schedule and defaults to Monday even when it is not first', () => {
    mockStudent = { rm: 12567 };
    mockScheduleState = {
      status: 'success',
      data: [
        { date: '2025-03-18', classes: [tuesdayClass] },
        { date: '2025-03-17', classes: [mondayClass] },
      ],
    };

    const view = render();

    expect(mockDispatch).toHaveBeenCalledWith({
      type: 'studentData/fetchSchedule',
      payload: 12567,
    });
    expect(view.current.status).toBe('success');
    expect(view.current.dayOptions.map(option => option.key)).toEqual([
      '2025-03-18',
      '2025-03-17',
    ]);
    expect(view.current.selectedDate).toBe('2025-03-17');
    expect(view.current.classes).toEqual([mondayClass]);
  });

  it('falls back to the first day when no Monday is present', () => {
    mockStudent = { rm: 1 };
    mockScheduleState = {
      status: 'success',
      data: [
        { date: '2025-03-18', classes: [] },
        { date: '2025-03-19', classes: [] },
      ],
    };

    expect(render().current.selectedDate).toBe('2025-03-18');
  });

  it('lets a picked day override the default and refetches on retry', () => {
    mockStudent = { rm: 1 };
    mockScheduleState = {
      status: 'success',
      data: [
        { date: '2025-03-17', classes: [mondayClass] },
        { date: '2025-03-18', classes: [tuesdayClass] },
      ],
    };

    const view = render();
    act(() => view.current.selectDate('2025-03-18'));
    expect(view.current.selectedDate).toBe('2025-03-18');
    expect(view.current.classes).toEqual([tuesdayClass]);

    mockDispatch.mockClear();
    act(() => view.current.retry());
    expect(mockDispatch).toHaveBeenCalledWith({
      type: 'studentData/fetchSchedule',
      payload: 1,
    });
  });

  it('dispatches nothing and stays empty without a selected student', () => {
    const view = render();

    expect(mockDispatch).not.toHaveBeenCalled();
    expect(view.current.dayOptions).toEqual([]);
    expect(view.current.selectedDate).toBe('');
    expect(view.current.classes).toEqual([]);

    act(() => view.current.retry());
    expect(mockDispatch).not.toHaveBeenCalled();
  });
});
