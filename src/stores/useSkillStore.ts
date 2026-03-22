import { create } from 'zustand'
import { skillService } from '../services/skillService'
import type { Skill } from '../types'

interface SkillState {
  skills: Skill[]
  loading: boolean
  error: string | null

  fetchSkills: () => Promise<void>
  createSkill: (data: Partial<Skill>) => Promise<void>
  updateSkill: (id: string, data: Partial<Skill>) => Promise<void>
  deleteSkill: (id: string) => Promise<void>
}

export const useSkillStore = create<SkillState>((set) => ({
  skills: [],
  loading: false,
  error: null,

  fetchSkills: async () => {
    set({ loading: true })
    try {
      const data = await skillService.getAll()
      set({ skills: data })
    } finally {
      set({ loading: false })
    }
  },

  createSkill: async (data) => {
    await skillService.create(data)
    const skills = await skillService.getAll()
    set({ skills })
  },

  updateSkill: async (id, data) => {
    await skillService.update(id, data)
    const skills = await skillService.getAll()
    set({ skills })
  },

  deleteSkill: async (id) => {
    await skillService.delete(id)
    set((state) => ({
      skills: state.skills.filter((s) => s.id !== id),
    }))
  },
}))