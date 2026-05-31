import { create } from "zustand"

interface MedFlowStore {
  searchOpen: boolean
  setSearchOpen: (open: boolean) => void
  recentPatientIds: string[]
  addRecentPatient: (id: string) => void
}

export const useMedFlowStore = create<MedFlowStore>((set) => ({
  searchOpen: false,
  setSearchOpen: (open) => set({ searchOpen: open }),
  recentPatientIds: ["24884", "10231", "68103"],
  addRecentPatient: (id) =>
    set((state) => ({
      recentPatientIds: [
        id,
        ...state.recentPatientIds.filter((r) => r !== id),
      ].slice(0, 5),
    })),
}))
