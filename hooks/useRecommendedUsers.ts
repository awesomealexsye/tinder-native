import { useQuery } from '@tanstack/react-query';
import { api } from '../services/api';

interface UseRecommendedUsersOptions {
  page?: number;
  perPage?: number;
  gender?: 'male' | 'female' | 'other';
  minAge?: number;
  maxAge?: number;
}

export const useRecommendedUsers = (options: UseRecommendedUsersOptions = {}) => {
  const { page = 1, perPage = 20, gender, minAge, maxAge } = options;

  return useQuery({
    queryKey: ['recommended', page, perPage, gender, minAge, maxAge],
    queryFn: () => api.getRecommendedUsers(page, perPage, {
      gender,
      min_age: minAge,
      max_age: maxAge,
    }),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
};

