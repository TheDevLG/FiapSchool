import { configureStore } from '@reduxjs/toolkit';

import authReducer, { login, logout, resetStatus } from './authSlice';

function makeStore() {
  return configureStore({ reducer: { auth: authReducer } });
}

describe('authSlice', () => {
  it('starts idle with no guardian', () => {
    const state = makeStore().getState().auth;
    expect(state.status).toBe('idle');
    expect(state.guardian).toBeNull();
  });

  it('authenticates valid credentials against the JSON data source', async () => {
    const store = makeStore();
    await store.dispatch(login({ cpf: '969.294.560-04', password: '123456' }));

    const state = store.getState().auth;
    expect(state.status).toBe('authenticated');
    expect(state.guardian?.firstName).toBe('Gustavo');
  });

  it('rejects an unknown password with an error status', async () => {
    const store = makeStore();
    await store.dispatch(login({ cpf: '96929456004', password: 'wrong' }));

    const state = store.getState().auth;
    expect(state.status).toBe('error');
    expect(state.guardian).toBeNull();
  });

  it('clears the guardian on logout', async () => {
    const store = makeStore();
    await store.dispatch(login({ cpf: '96929456004', password: '123456' }));
    store.dispatch(logout());

    const state = store.getState().auth;
    expect(state.guardian).toBeNull();
    expect(state.status).toBe('idle');
  });

  it('resets a lingering error back to idle when no guardian is set', async () => {
    const store = makeStore();
    await store.dispatch(login({ cpf: '96929456004', password: 'wrong' }));
    store.dispatch(resetStatus());

    expect(store.getState().auth.status).toBe('idle');
  });
});
