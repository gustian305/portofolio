import { create } from "zustand";
import { profileService } from "../services/profileService";
import type { Profile } from "../types";

interface State {
  profile: Profile | null;
  loading: boolean;

  fetchProfile: () => Promise<void>;
  updateProfile: (data: Partial<Profile>) => Promise<void>;
}

export const useProfileStore = create<State>((set, get) => ({
  profile: null,
  loading: false,

  fetchProfile: async () => {
    set({ loading: true });
    const data = await profileService.get();
    set({ profile: data, loading: false });
  },

  updateProfile: async (data) => {
    const current = get().profile;
    if (!current) return;

    await profileService.update(current.id, data);

    const updated = await profileService.get();
    set({ profile: updated });
  },
}));
