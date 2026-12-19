import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { authenticateGuardian } from '@/application/usecases';
import { createJsonGuardianRepository } from '@/data/repositories/jsonGuardianRepository';
import type { Guardian } from '@/domain';

const guardianRepository = createJsonGuardianRepository();

export type AuthStatus = 'idle' | 'loading' | 'authenticated' | 'error';

export type AuthState = {
  guardian: Guardian | null;
  status: AuthStatus;
};

export type LoginCredentials = {
  cpf: string;
  password: string;
};

const initialState: AuthState = {
  guardian: null,
  status: 'idle',
};

export const login = createAsyncThunk<
  Guardian,
  LoginCredentials,
  { rejectValue: 'INVALID_CREDENTIALS' }
>('auth/login', async ({ cpf, password }, { rejectWithValue }) => {
  const guardian = await authenticateGuardian(
    guardianRepository,
    cpf,
    password,
  );
  if (!guardian) {
    return rejectWithValue('INVALID_CREDENTIALS');
  }
  return guardian;
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.guardian = null;
      state.status = 'idle';
    },
    resetStatus(state) {
      state.status = state.guardian ? 'authenticated' : 'idle';
    },
  },
  extraReducers: builder => {
    builder
      .addCase(login.pending, state => {
        state.status = 'loading';
      })
      .addCase(login.fulfilled, (state, action) => {
        state.guardian = action.payload;
        state.status = 'authenticated';
      })
      .addCase(login.rejected, state => {
        state.status = 'error';
      });
  },
});

export const { logout, resetStatus } = authSlice.actions;

// Selectors use a structural state shape to avoid a cycle with the store module.
type AuthSlice = { auth: AuthState };
export const selectGuardian = (state: AuthSlice) => state.auth.guardian;
export const selectAuthStatus = (state: AuthSlice) => state.auth.status;
export const selectIsAuthenticated = (state: AuthSlice) =>
  state.auth.guardian !== null;

export default authSlice.reducer;
