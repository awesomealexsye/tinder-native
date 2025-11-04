import axios, { AxiosInstance, AxiosError } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_CONFIG } from '../constants/api.config';
import type {
  ApiResponse,
  PaginatedResponse,
  AuthResponse,
  RegisterData,
  LoginData,
  RecommendedUser,
  LikedUser,
  LikeData,
  DislikeData,
  User,
} from '../types/api.types';

class ApiClient {
  private client: AxiosInstance;
  private onUnauthorized?: () => void;

  constructor() {
    this.client = axios.create({
      baseURL: API_CONFIG.BASE_URL,
      timeout: API_CONFIG.TIMEOUT,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  private setupInterceptors(): void {
    // Request interceptor - Add auth token
    this.client.interceptors.request.use(
      async (config) => {
        try {
          const token = await AsyncStorage.getItem('authToken');
          if (token && config.headers) {
            // Remove "Bearer " prefix if token already includes it
            const cleanToken = token.startsWith('Bearer ') ? token.substring(7) : token;
            config.headers.Authorization = `Bearer ${cleanToken}`;
            console.log('🔑 Request interceptor: Added auth token, URL:', config.url);
          } else {
            console.log('⚠️ Request interceptor: No auth token found');
          }
        } catch (error) {
          console.error('Error getting auth token:', error);
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor - Handle errors
    this.client.interceptors.response.use(
      (response) => response.data,
      async (error: AxiosError) => {
        if (error.response?.status === 401) {
          // Token expired or invalid - trigger logout
          await AsyncStorage.removeItem('authToken');
          if (this.onUnauthorized) {
            this.onUnauthorized();
          }
        }
        return Promise.reject(error);
      }
    );
  }

  // Set callback for unauthorized responses
  setUnauthorizedCallback(callback: () => void): void {
    this.onUnauthorized = callback;
  }

  // Auth endpoints
  async register(data: RegisterData): Promise<ApiResponse<AuthResponse>> {
    return this.client.post('/auth/register', data);
  }

  async login(data: LoginData): Promise<ApiResponse<AuthResponse>> {
    return this.client.post('/auth/login', data);
  }

  async logout(): Promise<ApiResponse<void>> {
    return this.client.post('/auth/logout');
  }

  async getCurrentUser(): Promise<ApiResponse<User>> {
    return this.client.get('/auth/me');
  }

  // People endpoints
  async getRecommendedUsers(
    page: number = 1,
    perPage: number = 20,
    filters?: {
      gender?: 'male' | 'female' | 'other';
      min_age?: number;
      max_age?: number;
    }
  ): Promise<PaginatedResponse<RecommendedUser>> {
    const response = await this.client.get('/people/recommended', {
      params: {
        page,
        per_page: perPage,
        ...filters,
      },
    });
    
    // Handle nested data structure from API
    if (response.success && response.data && typeof response.data === 'object' && 'data' in response.data) {
      return {
        success: response.success,
        data: (response.data as any).data || [],
        meta: (response.data as any).meta || {
          current_page: 1,
          per_page: perPage,
          total: 0,
          last_page: 1,
        },
      };
    }
    
    return response;
  }

  async likeUser(userId: number): Promise<ApiResponse<LikeData>> {
    return this.client.post(`/people/${userId}/like`);
  }

  async dislikeUser(userId: number): Promise<ApiResponse<DislikeData>> {
    return this.client.post(`/people/${userId}/dislike`);
  }

  async getLikedUsers(
    page: number = 1,
    perPage: number = 20
  ): Promise<PaginatedResponse<LikedUser>> {
    try {
      console.log('📡 API: Calling getLikedUsers with page:', page, 'perPage:', perPage);
      const response = await this.client.get('/people/liked', {
        params: {
          page,
          per_page: perPage,
        },
      });
      
      console.log('📥 API: Raw response:', JSON.stringify(response, null, 2));
      
      // Handle nested data structure from API
      if (response.success && response.data && typeof response.data === 'object' && 'data' in response.data) {
        const normalized = {
          success: response.success,
          data: (response.data as any).data || [],
          meta: (response.data as any).meta || {
            current_page: 1,
            per_page: perPage,
            total: 0,
            last_page: 1,
          },
        };
        console.log('✅ API: Normalized response:', normalized);
        return normalized;
      }
      
      console.log('⚠️ API: Response structure not nested, returning as-is');
      return response;
    } catch (error: any) {
      console.error('❌ API Error in getLikedUsers:', error);
      console.error('Error response:', error.response?.data);
      throw error;
    }
  }
}

// Export singleton instance
export const api = new ApiClient();

