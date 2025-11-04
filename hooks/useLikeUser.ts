import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../services/api';

export const useLikeUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userId: number) => api.likeUser(userId),
    onSuccess: () => {
      // Invalidate queries to refresh data
      queryClient.invalidateQueries({ queryKey: ['recommended'] });
      queryClient.invalidateQueries({ queryKey: ['liked'] });
    },
  });
};

