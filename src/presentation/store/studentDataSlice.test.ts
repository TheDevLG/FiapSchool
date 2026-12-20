import reducer, {
  fetchReportCards,
  fetchSchedule,
  type StudentDataState,
} from './studentDataSlice';

const empty = { type: 'unknown' };

describe('studentDataSlice', () => {
  it('starts idle for both schedule and report', () => {
    const state = reducer(undefined, empty) as StudentDataState;
    expect(state.schedule.status).toBe('idle');
    expect(state.report.status).toBe('idle');
  });

  it('moves schedule through loading then success with its data', () => {
    let state = reducer(undefined, fetchSchedule.pending('req', 1));
    expect(state.schedule.status).toBe('loading');

    state = reducer(
      state,
      fetchSchedule.fulfilled([{ date: '2025-03-17', classes: [] }], 'req', 1),
    );
    expect(state.schedule.status).toBe('success');
    expect(state.schedule.data).toHaveLength(1);
  });

  it('marks report as error when the fetch is rejected', () => {
    const state = reducer(
      undefined,
      fetchReportCards.rejected(new Error('offline'), 'req', 1),
    );
    expect(state.report.status).toBe('error');
  });
});
