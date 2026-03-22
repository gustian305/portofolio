import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const uploadService = {
  async uploadImage(file: File): Promise<string> {
    const fileName = `${Date.now()}-${file.name}`

    const { error } = await supabase.storage
      .from('projects')
      .upload(fileName, file)

    if (error) throw error

    const { data } = supabase.storage
      .from('projects')
      .getPublicUrl(fileName)

    return data.publicUrl
  },
}