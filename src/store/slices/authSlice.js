import {createSlice} from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

const initialState = {
  isAuthenticated: false,
  user: null,
  token: null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart: state => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.error = null;
    },
    loginFailure: (state, action) => {
      state.loading = false;
      state.isAuthenticated = false;
      state.error = action.payload;
    },
    logout: state => {
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;
      state.loading = false;
      state.error = null;
    },
    setAuthFromStorage: (state, action) => {
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token;
    },
  },
});

export const {
  loginStart,
  loginSuccess,
  loginFailure,
  logout,
  setAuthFromStorage,
} = authSlice.actions;

// Login Thunk
export const loginUser = (email, password) => async dispatch => {
  try {
    dispatch(loginStart());
    await new Promise(resolve => setTimeout(resolve, 1500));

    const mockUser = {
      id: '1',
      name: email.split('@')[0],
      email: email,
    };
    const mockToken = 'dummy-token-' + Date.now();

    await AsyncStorage.setItem('userToken', mockToken);
    await AsyncStorage.setItem('userEmail', email);
    await AsyncStorage.setItem('userName', mockUser.name);
    await AsyncStorage.setItem('userData', JSON.stringify(mockUser));

    dispatch(loginSuccess({user: mockUser, token: mockToken}));
    return {success: true};
  } catch (error) {
    dispatch(loginFailure(error.message || 'Login failed'));
    return {success: false, error: error.message};
  }
};

// Signup Thunk
export const signupUser = (name, email, password) => async dispatch => {
  try {
    dispatch(loginStart());
    await new Promise(resolve => setTimeout(resolve, 1500));

    const mockUser = {id: '1', name: name, email: email};
    const mockToken = 'dummy-token-' + Date.now();

    await AsyncStorage.setItem('userToken', mockToken);
    await AsyncStorage.setItem('userEmail', email);
    await AsyncStorage.setItem('userName', name);
    await AsyncStorage.setItem('userData', JSON.stringify(mockUser));

    dispatch(loginSuccess({user: mockUser, token: mockToken}));
    return {success: true};
  } catch (error) {
    dispatch(loginFailure(error.message || 'Signup failed'));
    return {success: false, error: error.message};
  }
};

// Logout Thunk
export const logoutUser = () => async dispatch => {
  try {
    await AsyncStorage.clear();
    dispatch(logout());
    return {success: true};
  } catch (error) {
    return {success: false, error: error.message};
  }
};

// Check Auth Status
export const checkAuthStatus = () => async dispatch => {
  try {
    const token = await AsyncStorage.getItem('userToken');
    const userData = await AsyncStorage.getItem('userData');
    if (token && userData) {
      const user = JSON.parse(userData);
      dispatch(setAuthFromStorage({user, token}));
    }
  } catch (error) {
    console.log('Auth check error:', error);
  }
};

// Selectors
export const selectAuth = state => state.auth;
export const selectIsAuthenticated = state => state.auth.isAuthenticated;
export const selectUser = state => state.auth.user;
export const selectAuthLoading = state => state.auth.loading;
export const selectAuthError = state => state.auth.error;

export default authSlice.reducer;