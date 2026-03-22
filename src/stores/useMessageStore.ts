import { create } from 'zustand'
import { messageService } from '../services/messageService'
import type { Tables } from '../types/supabase'

type Message = Tables<'messages'>

interface State {
  messages: Message[]
  loading: boolean

  fetchMessages: () => Promise<void>
  deleteMessage: (id: string) => Promise<void>
  markAsRead: (id: string) => Promise<void>
}

export const useMessageStore = create<State>((set) => ({
  messages: [],
  loading: false,

  fetchMessages: async () => {
    set({ loading: true })
    const data = await messageService.getAll()
    set({ messages: data, loading: false })
  },

  deleteMessage: async (id) => {
    await messageService.delete(id)
    set((state) => ({
      messages: state.messages.filter((m) => m.id !== id),
    }))
  },

  markAsRead: async (id) => {
    await messageService.markAsRead(id)

    set((state) => ({
      messages: state.messages.map((m) =>
        m.id === id ? { ...m, is_read: true } : m
      ),
    }))
  },
}))