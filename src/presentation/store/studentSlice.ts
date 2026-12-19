import {
  createSelector,
  createSlice,
  type PayloadAction,
} from '@reduxjs/toolkit';

import type { Student } from '@/domain';

import { login, logout, type AuthState } from './authSlice';

export type StudentState = {
  selectedRm: number | null;
  selectedYear: string | null;
};

const initialState: StudentState = {
  selectedRm: null,
  selectedYear: null,
};

const studentSlice = createSlice({
  name: 'student',
  initialState,
  reducers: {
    setSelectedStudent(state, action: PayloadAction<number>) {
      state.selectedRm = action.payload;
      // A different student has a different report card; drop the chosen year.
      state.selectedYear = null;
    },
    setSelectedYear(state, action: PayloadAction<string>) {
      state.selectedYear = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(login.fulfilled, (state, action) => {
        // With a single student there is nothing to choose, so pre-select it and
        // skip the picker. With more than one, leave it unset so the picker opens.
        const { students } = action.payload;
        state.selectedRm =
          students.length === 1 ? students[0]?.rm ?? null : null;
        state.selectedYear = null;
      })
      .addCase(logout, state => {
        state.selectedRm = null;
        state.selectedYear = null;
      });
  },
});

export const { setSelectedStudent, setSelectedYear } = studentSlice.actions;

// Structural shape keeps selectors free of a cycle with the store module.
type StudentSlice = { auth: AuthState; student: StudentState };

const selectStudents = (state: StudentSlice): Student[] =>
  state.auth.guardian?.students ?? [];
const selectSelectedRm = (state: StudentSlice) => state.student.selectedRm;

export const selectSelectedStudent = createSelector(
  [selectStudents, selectSelectedRm],
  (students, selectedRm): Student | null => {
    const chosen = students.find(student => student.rm === selectedRm);
    return chosen ?? students[0] ?? null;
  },
);

export const selectSelectedYear = (state: StudentSlice) =>
  state.student.selectedYear;

export const selectHasSelectedStudent = (state: StudentSlice): boolean =>
  state.student.selectedRm !== null;

export const selectHasMultipleStudents = (state: StudentSlice): boolean =>
  selectStudents(state).length > 1;

export const selectHasStudents = (state: StudentSlice): boolean =>
  selectStudents(state).length > 0;

export default studentSlice.reducer;
