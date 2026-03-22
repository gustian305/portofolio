import { supabase } from '../lib/supabase'
import type { Skill } from '../types'

export const skillService = {
  async getAll(): Promise<Skill[]> {
    const { data, error } = await supabase
      .from('skills')
      .select('*')
      .order('level', { ascending: false })

    if (error) throw error
    return data ?? []
  },

  async create(payload: Partial<Skill>) {
    const { error } = await supabase.from('skills').insert(payload)
    if (error) throw error
  },

  async update(id: string, payload: Partial<Skill>) {
    const { error } = await supabase
      .from('skills')
      .update(payload)
      .eq('id', id)

    if (error) throw error
  },

  async delete(id: string) {
    const { error } = await supabase
      .from('skills')
      .delete()
      .eq('id', id)

    if (error) throw error
  },
}