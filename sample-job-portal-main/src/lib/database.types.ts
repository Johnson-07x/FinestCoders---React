export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string
          role: 'user' | 'recruiter'
          company_name: string | null
          phone: string | null
          resume_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name: string
          role: 'user' | 'recruiter'
          company_name?: string | null
          phone?: string | null
          resume_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string
          role?: 'user' | 'recruiter'
          company_name?: string | null
          phone?: string | null
          resume_url?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      jobs: {
        Row: {
          id: string
          recruiter_id: string
          title: string
          company: string
          location: string
          job_type: string
          salary_range: string | null
          description: string
          requirements: string
          benefits: string | null
          status: 'open' | 'closed'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          recruiter_id: string
          title: string
          company: string
          location: string
          job_type: string
          salary_range?: string | null
          description: string
          requirements: string
          benefits?: string | null
          status?: 'open' | 'closed'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          recruiter_id?: string
          title?: string
          company?: string
          location?: string
          job_type?: string
          salary_range?: string | null
          description?: string
          requirements?: string
          benefits?: string | null
          status?: 'open' | 'closed'
          created_at?: string
          updated_at?: string
        }
      }
      applications: {
        Row: {
          id: string
          job_id: string
          user_id: string
          cover_letter: string
          resume_url: string
          status: 'pending' | 'reviewed' | 'accepted' | 'rejected'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          job_id: string
          user_id: string
          cover_letter: string
          resume_url: string
          status?: 'pending' | 'reviewed' | 'accepted' | 'rejected'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          job_id?: string
          user_id?: string
          cover_letter?: string
          resume_url?: string
          status?: 'pending' | 'reviewed' | 'accepted' | 'rejected'
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}
