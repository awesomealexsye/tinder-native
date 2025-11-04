import { useQuery } from '@tanstack/react-query';
import { api } from '../services/api';

interface UseLikedUsersOptions {
  page?: number;
  perPage?: number;
}

export const useLikedUsers = (options: UseLikedUsersOptions = {}) => {
  const { page = 1, perPage = 20 } = options;

  return useQuery({
    queryKey: ['liked', page, perPage],
    queryFn: () => api.getLikedUsers(page, perPage),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
};

