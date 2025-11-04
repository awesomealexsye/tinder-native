import { atom } from 'recoil';
import type { User } from '../../types/api.types';

export const authTokenAtom = atom<string | null>({
  key: 'authToken',
  default: null,
});

export const currentUserAtom = atom<User | null>({
  key: 'currentUser',
  default: null,
});

