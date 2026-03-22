import type { Tables, TablesInsert } from './supabase'

export type Project = Tables<'projects'>
export type ProjectInsert = TablesInsert<'projects'>

export type Profile = Tables<'profile'>
export type Skill = Tables<'skills'>
export type Experience = Tables<'experiences'>
export type MessageInsert = TablesInsert<'messages'>