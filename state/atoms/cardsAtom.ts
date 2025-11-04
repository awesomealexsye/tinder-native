import { atom } from 'recoil';

export const currentCardIndexAtom = atom<number>({
  key: 'currentCardIndex',
  default: 0,
});

