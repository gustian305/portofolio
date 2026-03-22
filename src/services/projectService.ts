import { supabase } from "../lib/supabase";
import type { Project } from "../types";

export const projectService = {
  async getAll(): Promise<Project[]> {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data ?? [];
  },

  async getFeatured(): Promise<Project[]> {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("featured", true);

    if (error) throw error;
    return data ?? [];
  },

  async getBySlug(slug: string): Promise<Project | null> {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("slug", slug)
      .single();

    if (error) throw error;
    return data;
  },

  async create(payload: any) {
    const { error } = await supabase.from("projects").insert(payload);
    if (error) throw error;
  },

  async delete(id: string) {
    const { error } = await supabase.from("projects").delete().eq("id", id);

    if (error) throw error;
  },

  async update(id: string, payload: any) {
    const { error } = await supabase
      .from("projects")
      .update(payload)
      .eq("id", id);

    if (error) throw error;
  },
};
