import { create } from "zustand";
import type { Project, ProjectInsert } from "../types";
import { projectService } from "../services/projectService";

interface ProjectState {
  projects: Project[];
  featured: Project[];
  loading: boolean;
  error: string | null;

  fetchProjects: () => Promise<void>;
  fetchFeatured: () => Promise<void>;

  createProject: (payload: ProjectInsert) => Promise<void>;
  updateProject: (id: string, payload: Partial<ProjectInsert>) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
}

export const useProjectStore = create<ProjectState>((set) => ({
  projects: [],
  featured: [],
  loading: false,
  error: null,

  // ========================
  // FETCH ALL
  // ========================
  fetchProjects: async () => {
    set({ loading: true, error: null });
    try {
      const data = await projectService.getAll();
      set({ projects: data });
    } catch (err: any) {
      set({ error: err.message });
    } finally {
      set({ loading: false });
    }
  },

  // ========================
  // FETCH FEATURED
  // ========================
  fetchFeatured: async () => {
    set({ loading: true, error: null });
    try {
      const data = await projectService.getFeatured();
      set({ featured: data });
    } catch (err: any) {
      set({ error: err.message });
    } finally {
      set({ loading: false });
    }
  },

  // ========================
  // CREATE
  // ========================
  createProject: async (payload) => {
    try {
      await projectService.create(payload);
      const data = await projectService.getAll();
      set({ projects: data });
    } catch (err: any) {
      set({ error: err.message });
    }
  },

  // ========================
  // UPDATE
  // ========================
  updateProject: async (id, payload) => {
    await projectService.update(id, payload);
    const data = await projectService.getAll();
    set({ projects: data });
  },

  // ========================
  // DELETE
  // ========================
  deleteProject: async (id) => {
    try {
      await projectService.delete(id);
      set((state) => ({
        projects: state.projects.filter((p) => p.id !== id),
      }));
    } catch (err: any) {
      set({ error: err.message });
    }
  },
}));
