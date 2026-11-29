import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createUser, fetchUser, fetchUsers } from '../api/users.js';

export const useUsers = () => useQuery({ queryKey: ['users'], queryFn: fetchUsers, staleTime: Infinity, refetchOnWindowFocus: false });
export const useUser = (id) =>
  useQuery({ queryKey: ['users', id], queryFn: () => fetchUser(id), enabled: !!id });

export function useCreateUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createUser,
    onSuccess: (created) => {
      // JSONPlaceholder doesn't persist, and always answers with id 11,
      // so we give the new user a unique id and patch the cache.
      // With a real API use: qc.invalidateQueries({ queryKey: ['users'] });
      qc.setQueryData(['users'], (old = []) => {
        const nextId = Math.max(0, ...old.map((u) => u.id)) + 1;
        return [...old, { ...created, id: nextId }];
      });
    },
  });
}
