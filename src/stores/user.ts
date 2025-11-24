import type { UserDto } from "@/api"
import { create } from "zustand"

interface UserState {
  user: UserDto | null
  setUser: (user: UserDto | null) => void
}

export const useUserStore = create<UserState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
}))
