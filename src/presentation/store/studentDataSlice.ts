import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { createJsonStudentRepository } from '@/data/repositories/jsonStudentRepository';
import type { ReportCard, ScheduleDay } from '@/domain';

import { logout } from './authSlice';

const studentRepository = createJsonStudentRepository();

export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error';

type AsyncSlice<TData> = {
  status: AsyncStatus;
  data: TData;
};

export type StudentDataState = {
  schedule: AsyncSlice<ScheduleDay[]>;
  report: AsyncSlice<ReportCard[]>;
};

const initialState: StudentDataState = {
  schedule: { status: 'idle', data: [] },
  report: { status: 'idle', data: [] },
};

export const fetchSchedule = createAsyncThunk<ScheduleDay[], number>(
  'studentData/fetchSchedule',
  studentRm => studentRepository.getSchedule(studentRm),
);

export const fetchReportCards = createAsyncThunk<ReportCard[], number>(
  'studentData/fetchReportCards',
  studentRm => studentRepository.getReportCards(studentRm),
);

const studentDataSlice = createSlice({
  name: 'studentData',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchSchedule.pending, state => {
        state.schedule.status = 'loading';
      })
      .addCase(fetchSchedule.fulfilled, (state, action) => {
        state.schedule.status = 'success';
        state.schedule.data = action.payload;
      })
      .addCase(fetchSchedule.rejected, state => {
        state.schedule.status = 'error';
      })
      .addCase(fetchReportCards.pending, state => {
        state.report.status = 'loading';
      })
      .addCase(fetchReportCards.fulfilled, (state, action) => {
        state.report.status = 'success';
        state.report.data = action.payload;
      })
      .addCase(fetchReportCards.rejected, state => {
        state.report.status = 'error';
      })
      .addCase(logout, () => initialState);
  },
});

// Structural shape keeps selectors free of a cycle with the store module.
type StudentDataSlice = { studentData: StudentDataState };
export const selectScheduleState = (state: StudentDataSlice) =>
  state.studentData.schedule;
export const selectReportState = (state: StudentDataSlice) =>
  state.studentData.report;

export default studentDataSlice.reducer;
