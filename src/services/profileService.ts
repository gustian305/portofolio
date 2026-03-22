import { supabase } from "../lib/supabase";
import type { Profile } from "../types";

export const profileService = {
  async get(): Promise<Profile | null> {
    const { data, error } = await supabase.from("profile").select("*").single();

    if (error) throw error;
    return data;
  },

  async update(id: string, payload: Partial<Profile>) {
    const { error } = await supabase
      .from("profile")
      .update(payload)
      .eq("id", id);

    if (error) throw error;
  },
};
