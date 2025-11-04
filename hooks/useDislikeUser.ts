import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../services/api';

export const useDislikeUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userId: number) => api.dislikeUser(userId),
    onSuccess: () => {
      // Invalidate recommended users query to refresh
      queryClient.invalidateQueries({ queryKey: ['recommended'] });
    },
  });
};

