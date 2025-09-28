import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { User, AuthResponse, authAPI, LoginCredentials, SignupCredentials } from '@/lib/api';
import { customToast } from '@/hooks/use-toast';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

type AuthAction =
  | { type: 'LOGIN_START' }
  | { type: 'LOGIN_SUCCESS'; payload: User }
  | { type: 'LOGIN_FAILURE'; payload: string }
  | { type: 'LOGOUT' }
  | { type: 'CLEAR_ERROR' };

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'LOGIN_START':
      return { ...state, isLoading: true, error: null };
    case 'LOGIN_SUCCESS':
      return { ...state, user: action.payload, isAuthenticated: true, isLoading: false, error: null };
    case 'LOGIN_FAILURE':
      return { ...state, user: null, isAuthenticated: false, isLoading: false, error: action.payload };
    case 'LOGOUT':
      return { ...state, user: null, isAuthenticated: false, isLoading: false, error: null };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    default:
      return state;
  }
};

interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  signup: (credentials: SignupCredentials) => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Load existing auth from localStorage
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user_data');
    if (token && userData) {
      try {
        const user: User = JSON.parse(userData);
        dispatch({ type: 'LOGIN_SUCCESS', payload: user });
      } catch {
        localStorage.removeItem('token');
        localStorage.removeItem('user_data');
      }
    }
  }, []);

  const login = async (credentials: LoginCredentials) => {
    dispatch({ type: 'LOGIN_START' });
    try {
      const response: AuthResponse = await authAPI.login(credentials);
      localStorage.setItem('token', response.token);
      localStorage.setItem('user_data', JSON.stringify(response.user));
      dispatch({ type: 'LOGIN_SUCCESS', payload: response.user });

      customToast({
        title: 'Login successful',
        description: `Welcome back, ${response.user.email}!`,
      });
    } catch (error: any) {
      console.error('login error', error);
      const msg = error?.response?.data?.message || error?.message || 'Login failed. Please try again.';
      dispatch({ type: 'LOGIN_FAILURE', payload: msg });
      customToast({ title: 'Login failed', description: msg });
    }
  };

  const signup = async (credentials: SignupCredentials) => {
    dispatch({ type: 'LOGIN_START' });
    try {
      const response: AuthResponse = await authAPI.signup(credentials);
      localStorage.setItem('token', response.token);
      localStorage.setItem('user_data', JSON.stringify(response.user));
      dispatch({ type: 'LOGIN_SUCCESS', payload: response.user });

      customToast({
        title: 'Account created successfully',
        description: `Welcome to HR AI Assistant, ${response.user.email}!`,
      });
    } catch (error: any) {
      console.error('signup error', error);
      const msg = error?.response?.data?.message || error?.message || 'Signup failed. Please try again.';
      dispatch({ type: 'LOGIN_FAILURE', payload: msg });
      customToast({ title: 'Signup failed', description: msg });
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user_data');
    dispatch({ type: 'LOGOUT' });

    customToast({
      title: 'Logged out',
      description: 'You have been successfully logged out.',
    });
  };

  const clearError = () => dispatch({ type: 'CLEAR_ERROR' });

  return (
    <AuthContext.Provider value={{ ...state, login, signup, logout, clearError }}>
      {children}
    </AuthContext.Provider>
  );
};
