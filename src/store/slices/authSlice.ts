import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

type AuthState = {
  isLoggedIn: boolean;
  userEmail: string | null;
  loading: boolean;
  error: string | null;
};

const initialState: AuthState = {
  isLoggedIn: false,
  userEmail: null,
  loading: false,
  error: null,
};

export const loginThunk = createAsyncThunk<
  string,
  { email: string; password: string },
  { rejectValue: string }
> ('auth/login', async ({ email, password }, { rejectWithValue }) => {
  if (!email.includes('@')) {
    return rejectWithValue('Please enter a valid email address.');
  }
  if (password.length < 6) {
    return rejectWithValue('Password must be at least 6 characters.');
  }
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 800));
  return email;
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.isLoggedIn = false;
      state.userEmail = null;
      state.error = null;
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action: PayloadAction<string>) => {
        state.loading = false;
        state.isLoggedIn = true;
        state.userEmail = action.payload;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Login failed. Please try again.';
      });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;
