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
      days: {
        Row: {
          id: string
          day_number: number
          date_label: string
          title: string
          created_at: string
        }
        Insert: {
          id?: string
          day_number: number
          date_label: string
          title: string
          created_at?: string
        }
        Update: {
          id?: string
          day_number?: number
          date_label?: string
          title?: string
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tasks_day_id_fkey"
            columns: ["id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["day_id"]
          },
          {
            foreignKeyName: "info_content_day_id_fkey"
            columns: ["id"]
            isOneToOne: false
            referencedRelation: "info_content"
            referencedColumns: ["day_id"]
          }
        ]
      }
      tasks: {
        Row: {
          id: string
          day_id: string
          text: string
          order_index: number
          created_at: string
        }
        Insert: {
          id?: string
          day_id: string
          text: string
          order_index: number
          created_at?: string
        }
        Update: {
          id?: string
          day_id?: string
          text?: string
          order_index?: number
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tasks_day_id_fkey"
            columns: ["day_id"]
            isOneToOne: false
            referencedRelation: "days"
            referencedColumns: ["id"]
          }
        ]
      }
      info_content: {
        Row: {
          id: string
          day_id: string
          tab_type: string
          items: Json
          created_at: string
        }
        Insert: {
          id?: string
          day_id: string
          tab_type: string
          items: Json
          created_at?: string
        }
        Update: {
          id?: string
          day_id?: string
          tab_type?: string
          items?: Json
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "info_content_day_id_fkey"
            columns: ["day_id"]
            isOneToOne: false
            referencedRelation: "days"
            referencedColumns: ["id"]
          }
        ]
      }
      pre_trip_groups: {
        Row: {
          id: string
          title: string
          emoji: string
          order_index: number
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          emoji: string
          order_index: number
          created_at?: string
        }
        Update: {
          id?: string
          title?: string
          emoji?: string
          order_index?: number
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pre_trip_tasks_group_id_fkey"
            columns: ["id"]
            isOneToOne: false
            referencedRelation: "pre_trip_tasks"
            referencedColumns: ["group_id"]
          }
        ]
      }
      pre_trip_tasks: {
        Row: {
          id: string
          group_id: string
          text: string
          order_index: number
          created_at: string
        }
        Insert: {
          id?: string
          group_id: string
          text: string
          order_index: number
          created_at?: string
        }
        Update: {
          id?: string
          group_id?: string
          text?: string
          order_index?: number
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pre_trip_tasks_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "pre_trip_groups"
            referencedColumns: ["id"]
          }
        ]
      }
      user_task_progress: {
        Row: {
          id: string
          user_id: string
          task_id: string
          is_completed: boolean
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          task_id: string
          is_completed?: boolean
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          task_id?: string
          is_completed?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_task_progress_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          }
        ]
      }
      user_pre_trip_progress: {
        Row: {
          id: string
          user_id: string
          pre_trip_task_id: string
          is_completed: boolean
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          pre_trip_task_id: string
          is_completed?: boolean
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          pre_trip_task_id?: string
          is_completed?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_pre_trip_progress_pre_trip_task_id_fkey"
            columns: ["pre_trip_task_id"]
            isOneToOne: false
            referencedRelation: "pre_trip_tasks"
            referencedColumns: ["id"]
          }
        ]
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
  }
}
