import { create } from 'zustand'
import type { User } from '@supabase/supabase-js'
import { authService } from '../services/authService'

interface AuthState {
  user: User | null
  loading: boolean

  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  fetchUser: () => Promise<void>
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: true,

  fetchUser: async () => {
    const user = await authService.getUser()
    set({ user, loading: false })
  },

  login: async (email, password) => {
    const res = await authService.login(email, password)
    set({ user: res.user })
  },

  logout: async () => {
    await authService.logout()
    set({ user: null })
  },
}))