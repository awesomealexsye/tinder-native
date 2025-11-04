import { useCallback } from 'react';
import { useRecoilState } from 'recoil';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authTokenAtom, currentUserAtom } from '../state/atoms/authAtom';
import { api } from '../services/api';
import type { LoginData, RegisterData } from '../types/api.types';

export const useAuth = () => {
  const [token, setToken] = useRecoilState(authTokenAtom);
  const [user, setUser] = useRecoilState(currentUserAtom);
  const router = useRouter();

  const login = useCallback(async (data: LoginData) => {
    try {
      const response = await api.login(data);
      const { token: authToken, user: userData } = response.data;
      
      await AsyncStorage.setItem('authToken', authToken);
      setToken(authToken);
      setUser(userData);
      
      return { success: true };
    } catch (error: any) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Login failed' 
      };
    }
  }, [setToken, setUser]);

  const register = useCallback(async (data: RegisterData) => {
    try {
      const response = await api.register(data);
      const { token: authToken, user: userData } = response.data;
      
      await AsyncStorage.setItem('authToken', authToken);
      setToken(authToken);
      setUser(userData);
      
      return { success: true };
    } catch (error: any) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Registration failed' 
      };
    }
  }, [setToken, setUser]);

  const logout = useCallback(async () => {
    try {
      await api.logout();
    } catch (error) {
      // Continue logout even if API call fails
      console.error('Logout API error:', error);
    } finally {
      await AsyncStorage.removeItem('authToken');
      setToken(null);
      setUser(null);
      router.replace('/(auth)/login');
    }
  }, [setToken, setUser, router]);

  const checkAuth = useCallback(async () => {
    try {
      const storedToken = await AsyncStorage.getItem('authToken');
      if (storedToken) {
        setToken(storedToken);
        // Optionally fetch current user
        const response = await api.getCurrentUser();
        setUser(response.data);
        return true;
      }
      return false;
    } catch (error) {
      await AsyncStorage.removeItem('authToken');
      setToken(null);
      setUser(null);
      return false;
    }
  }, [setToken, setUser]);

  return {
    token,
    user,
    login,
    register,
    logout,
    checkAuth,
    isAuthenticated: !!token,
  };
};

