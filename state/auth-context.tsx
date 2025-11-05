import AsyncStorage from '@react-native-async-storage/async-storage';
import { useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { api } from '../services/api';
import type { LoginData, RegisterData, User } from '../types/api.types';

interface AuthContextValue {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  login: (data: LoginData) => Promise<{ success: boolean; error?: string }>;
  register: (data: RegisterData) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<boolean>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const queryClient = useQueryClient();

  const login = useCallback(async (data: LoginData) => {
    try {
      const response = await api.login(data);
      const { token: authToken, user: userData } = response.data;
      await AsyncStorage.setItem('authToken', authToken);
      setToken(authToken);
      setUser(userData);
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error?.response?.data?.message || 'Login failed' };
    }
  }, []);

  const register = useCallback(async (data: RegisterData) => {
    try {
      const response = await api.register(data);
      const { token: authToken, user: userData } = response.data;
      await AsyncStorage.setItem('authToken', authToken);
      setToken(authToken);
      setUser(userData);
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error?.response?.data?.message || 'Registration failed' };
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await api.logout();
    } catch (error) {
      console.error('Logout API error:', error);
      // Continue with logout even if API call fails
    } finally {
      // Clear all storage
      try {
        await AsyncStorage.multiRemove([
          'authToken',
          // Clear any other auth-related keys if they exist
        ]);
        console.log('✅ Storage cleared');
      } catch (storageError) {
        console.error('Error clearing storage:', storageError);
        // Fallback: clear individually if multiRemove fails
        try {
          await AsyncStorage.removeItem('authToken');
        } catch (e) {
          console.error('Error removing authToken:', e);
        }
      }
      
      // Clear React Query cache
      try {
        queryClient.clear();
        console.log('✅ React Query cache cleared');
      } catch (cacheError) {
        console.error('Error clearing cache:', cacheError);
      }
      
      // Clear state
      setToken(null);
      setUser(null);
      
      // Navigate to login screen
      console.log('🔐 Navigating to login screen');
      router.replace('/(auth)/login');
    }
  }, [queryClient]);

  const checkAuth = useCallback(async () => {
    try {
      const stored = await AsyncStorage.getItem('authToken');
      if (stored) {
        setToken(stored);
        try {
          const me = await api.getCurrentUser();
          setUser(me.data as unknown as User);
        } catch {
          // ignore profile fetch errors
        }
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }, []);

  const value = useMemo<AuthContextValue>(() => ({
    token,
    user,
    isAuthenticated: !!token,
    login,
    register,
    logout,
    checkAuth,
  }), [token, user, login, register, logout, checkAuth]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuthContext = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuthContext must be used within AuthProvider');
  return ctx;
};


