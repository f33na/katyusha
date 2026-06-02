import { create } from "zustand";

interface HeaderStore {
    isPaged: boolean;
    setIsPaged: (value: boolean) => void;
}

export const useHeaderStore = create<HeaderStore>((set) => ({
    isPaged: true,
    setIsPaged: (isPaged) => set({ isPaged }),
}));
