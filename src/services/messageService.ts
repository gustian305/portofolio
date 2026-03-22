import { supabase } from '../lib/supabase'
import type { Tables, TablesInsert } from '../types/supabase'

type Message = Tables<'messages'>
type MessageInsert = TablesInsert<'messages'>

export const messageService = {
  // GET ALL
  async getAll(): Promise<Message[]> {
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    return data ?? []
  },

  // CREATE (contact form)
  async create(payload: MessageInsert) {
    const { error } = await supabase
      .from('messages')
      .insert(payload)

    if (error) throw error
  },

  // DELETE
  async delete(id: string) {
    const { error } = await supabase
      .from('messages')
      .delete()
      .eq('id', id)

    if (error) throw error
  },

  // MARK AS READ
  async markAsRead(id: string) {
    const { error } = await supabase
      .from('messages')
      .update({ is_read: true })
      .eq('id', id)

    if (error) throw error
  },
}