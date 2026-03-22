import { create } from 'zustand'
import { experienceService } from '../services/experienceService'
import type { Experience } from '../types'

interface State {
  experiences: Experience[]
  loading: boolean

  fetchExperiences: () => Promise<void>
  createExperience: (data: Partial<Experience>) => Promise<void>
  updateExperience: (id: string, data: Partial<Experience>) => Promise<void>
  deleteExperience: (id: string) => Promise<void>
}

export const useExperienceStore = create<State>((set) => ({
  experiences: [],
  loading: false,

  fetchExperiences: async () => {
    set({ loading: true })
    const data = await experienceService.getAll()
    set({ experiences: data, loading: false })
  },

  createExperience: async (data) => {
    await experienceService.create(data)
    const list = await experienceService.getAll()
    set({ experiences: list })
  },

  updateExperience: async (id, data) => {
    await experienceService.update(id, data)
    const list = await experienceService.getAll()
    set({ experiences: list })
  },

  deleteExperience: async (id) => {
    await experienceService.delete(id)
    set((state) => ({
      experiences: state.experiences.filter((e) => e.id !== id),
    }))
  },
}))