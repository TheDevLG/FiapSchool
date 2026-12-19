import { configureStore } from '@reduxjs/toolkit';

import authReducer, { login, logout } from './authSlice';
import studentReducer, {
  selectHasMultipleStudents,
  selectHasSelectedStudent,
  selectHasStudents,
  selectSelectedStudent,
  selectSelectedYear,
  setSelectedStudent,
  setSelectedYear,
} from './studentSlice';

function makeStore() {
  return configureStore({
    reducer: { auth: authReducer, student: studentReducer },
  });
}

async function makeLoggedInStore() {
  const store = makeStore();
  await store.dispatch(login({ cpf: '969.294.560-04', password: '123456' }));
  return store;
}

describe('studentSlice', () => {
  it('starts with no student or year selected', () => {
    const state = makeStore().getState().student;
    expect(state.selectedRm).toBeNull();
    expect(state.selectedYear).toBeNull();
  });

  it('does not auto-select when the guardian has multiple students', async () => {
    const store = await makeLoggedInStore();

    expect(store.getState().student.selectedRm).toBeNull();
    expect(selectHasSelectedStudent(store.getState())).toBe(false);
  });

  it('auto-selects the only student for a single-student guardian', async () => {
    const store = makeStore();
    await store.dispatch(login({ cpf: '508.795.670-07', password: '987654' }));
    const onlyStudent = store.getState().auth.guardian?.students[0];

    expect(store.getState().student.selectedRm).toBe(onlyStudent?.rm);
    expect(selectHasSelectedStudent(store.getState())).toBe(true);
  });

  it('reports multiple students for a guardian with more than one', async () => {
    const store = await makeLoggedInStore();
    expect(selectHasMultipleStudents(store.getState())).toBe(true);
  });

  it('reports no students before login and students once logged in', async () => {
    const store = makeStore();
    expect(selectHasStudents(store.getState())).toBe(false);

    await store.dispatch(login({ cpf: '969.294.560-04', password: '123456' }));
    expect(selectHasStudents(store.getState())).toBe(true);
  });

  it('switches the selected student and resets the chosen year', async () => {
    const store = await makeLoggedInStore();
    const secondStudent = store.getState().auth.guardian?.students[1];

    store.dispatch(setSelectedYear('2024'));
    expect(selectSelectedYear(store.getState())).toBe('2024');

    store.dispatch(setSelectedStudent(secondStudent!.rm));

    expect(selectSelectedStudent(store.getState())?.rm).toBe(secondStudent?.rm);
    expect(selectSelectedYear(store.getState())).toBeNull();
  });

  it('clears the selection on logout', async () => {
    const store = await makeLoggedInStore();
    store.dispatch(logout());

    const state = store.getState().student;
    expect(state.selectedRm).toBeNull();
    expect(state.selectedYear).toBeNull();
  });
});
