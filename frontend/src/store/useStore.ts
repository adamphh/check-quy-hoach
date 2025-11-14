import create from 'zustand';

type State = {
  selectedParcel: any | null;
  setSelectedParcel: (p: any | null) => void;
}

export const useStore = create<State>((set) => ({
  selectedParcel: null,
  setSelectedParcel: (p) => set({ selectedParcel: p })
}));
