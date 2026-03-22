import { supabase } from '../lib/supabase'
import type { Experience } from '../types'

export const experienceService = {
  async getAll(): Promise<Experience[]> {
    const { data, error } = await supabase
      .from('experiences')
      .select('*')
      .order('start_date', { ascending: false })

    if (error) throw error
    return data ?? []
  },

  async create(payload: Partial<Experience>) {
    const { error } = await supabase
      .from('experiences')
      .insert(payload)

    if (error) throw error
  },

  async update(id: string, payload: Partial<Experience>) {
    const { error } = await supabase
      .from('experiences')
      .update(payload)
      .eq('id', id)

    if (error) throw error
  },

  async delete(id: string) {
    const { error } = await supabase
      .from('experiences')
      .delete()
      .eq('id', id)

    if (error) throw error
  },
}