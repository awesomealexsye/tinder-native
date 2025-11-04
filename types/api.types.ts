export interface User {
  id: number;
  name: string;
  email: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  bio?: string;
  location?: string;
  latitude?: number;
  longitude?: number;
}

export interface Photo {
  id: number;
  url: string;
  display_order: number;
  is_primary: boolean;
}

export interface RecommendedUser {
  id: number;
  name: string;
  age: number;
  bio?: string;
  location?: string;
  distance_km?: number;
  photos: Photo[];
}

export interface LikedUser extends RecommendedUser {
  liked_at: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  meta: {
    current_page: number;
    per_page: number;
    total: number;
    last_page: number;
  };
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  location?: string;
  bio?: string;
  latitude?: number;
  longitude?: number;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface LikeData {
  liked_user_id: number;
  liked_at: string;
}

export interface DislikeData {
  disliked_user_id: number;
  disliked_at: string;
}

