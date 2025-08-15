import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type AuthState = {
  token: string | null;
  username: string | null;
};

const load = (): AuthState => {
  try {
    const raw = localStorage.getItem('auth');
    if (raw) return JSON.parse(raw) as AuthState;
  } catch {}
  return { token: null, username: null };
};

const save = (s: AuthState) => {
  try { localStorage.setItem('auth', JSON.stringify(s)); } catch {}
};

const initialState: AuthState = load();

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, action: PayloadAction<{ token: string; username: string }>) {
      state.token = action.payload.token;
      state.username = action.payload.username;
      save(state);
    },
    logout(state) {
      state.token = null;
      state.username = null;
      localStorage.removeItem('auth');
    },
  },
  selectors: {
    selectIsAuthed: (s) => Boolean(s.token),
    selectUsername: (s) => s.username,
    selectToken: (s) => s.token,
  },
});

export const { setCredentials, logout } = authSlice.actions;
export const { selectIsAuthed, selectUsername, selectToken } = authSlice.selectors;
export default authSlice.reducer;