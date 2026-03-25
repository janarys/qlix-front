import { getCookie, setCookie } from 'cookies-next';
import { create } from 'zustand';

interface ICardStore {
    selectedCardId: null | string,
    selectCard: (id: string) => void
}


export const useCardStore = create<ICardStore>((set) => ({
    selectedCardId: null,
    selectCard: (id) => set(() => ({ selectedCardId: id }))
}))