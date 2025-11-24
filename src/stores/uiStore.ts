import { create } from "zustand"

interface UIState {
  sidebarCollapsed: boolean
  toggleSidebar: () => void
  loading: boolean
  setLoading: (loading: boolean) => void
}

export const useUIStore = create<UIState>((set) => ({
  sidebarCollapsed: false,
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  loading: false,
  setLoading: (loading) => set({ loading }),
}))
