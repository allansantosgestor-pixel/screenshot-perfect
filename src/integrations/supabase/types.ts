export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      events: {
        Row: {
          date: string
          description: string
          details: NonNullable<Json>
          group_id: string | null
          id: string
          institution_id: string | null
          name: string
          position: number
          status: string
        }
        ComputedFields: never
        Insert: {
          date: string
          description?: string
          details?: NonNullable<Json>
          group_id?: string | null
          id?: string
          institution_id?: string | null
          name: string
          position?: number
          status?: string
        }
        Update: {
          date?: string
          description?: string
          details?: NonNullable<Json>
          group_id?: string | null
          id?: string
          institution_id?: string | null
          name?: string
          position?: number
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "events_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "work_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
        ]
      }
      goals: {
        Row: {
          deadline: string | null
          description: string
          details: NonNullable<Json>
          group_id: string | null
          id: string
          indicator_id: string | null
          initial_value: number
          institution_id: string | null
          name: string
          position: number
          status: string
          target_value: number
          unit: string
          value: number
          year: number
        }
        ComputedFields: never
        Insert: {
          deadline?: string | null
          description?: string
          details?: NonNullable<Json>
          group_id?: string | null
          id?: string
          indicator_id?: string | null
          initial_value?: number
          institution_id?: string | null
          name: string
          position?: number
          status?: string
          target_value?: number
          unit?: string
          value?: number
          year?: number
        }
        Update: {
          deadline?: string | null
          description?: string
          details?: NonNullable<Json>
          group_id?: string | null
          id?: string
          indicator_id?: string | null
          initial_value?: number
          institution_id?: string | null
          name?: string
          position?: number
          status?: string
          target_value?: number
          unit?: string
          value?: number
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "goals_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "work_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "goals_indicator_id_fkey"
            columns: ["indicator_id"]
            isOneToOne: false
            referencedRelation: "indicators"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "goals_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
        ]
      }
      indicators: {
        Row: {
          description: string
          details: NonNullable<Json>
          group_id: string | null
          id: string
          name: string
          position: number
          source: string
          unit: string
          value: number
          year: number
          indicator_result: number | null
        }
        ComputedFields: "indicator_result"
        Insert: {
          description?: string
          details?: NonNullable<Json>
          group_id?: string | null
          id?: string
          name: string
          position?: number
          source?: string
          unit?: string
          value?: number
          year?: number
        }
        Update: {
          description?: string
          details?: NonNullable<Json>
          group_id?: string | null
          id?: string
          name?: string
          position?: number
          source?: string
          unit?: string
          value?: number
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "indicators_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "work_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      institutions: {
        Row: {
          category: string
          description: string
          details: NonNullable<Json>
          group_ids: string[]
          id: string
          name: string
          position: number
          status: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          description?: string
          details?: NonNullable<Json>
          group_ids?: string[]
          id?: string
          name: string
          position?: number
          status?: string
        }
        Update: {
          category?: string
          description?: string
          details?: NonNullable<Json>
          group_ids?: string[]
          id?: string
          name?: string
          position?: number
          status?: string
        }
        Relationships: []
      }
      member_contacts: {
        Row: {
          email: string
          linkedin: string
          member_id: string
          phone: string
          publish: boolean
        }
        ComputedFields: never
        Insert: {
          email?: string
          linkedin?: string
          member_id: string
          phone?: string
          publish?: boolean
        }
        Update: {
          email?: string
          linkedin?: string
          member_id?: string
          phone?: string
          publish?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "member_contacts_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: true
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
        ]
      }
      members: {
        Row: {
          description: string
          details: NonNullable<Json>
          group_ids: string[]
          id: string
          institution_id: string | null
          name: string
          position: number
          status: string
        }
        ComputedFields: never
        Insert: {
          description?: string
          details?: NonNullable<Json>
          group_ids?: string[]
          id?: string
          institution_id?: string | null
          name: string
          position?: number
          status?: string
        }
        Update: {
          description?: string
          details?: NonNullable<Json>
          group_ids?: string[]
          id?: string
          institution_id?: string | null
          name?: string
          position?: number
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "members_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
        ]
      }
      platform_settings: {
        Row: {
          description: string
          details: NonNullable<Json>
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          description?: string
          details?: NonNullable<Json>
          id?: string
          name?: string
        }
        Update: {
          description?: string
          details?: NonNullable<Json>
          id?: string
          name?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      work_groups: {
        Row: {
          color: string
          description: string
          details: NonNullable<Json>
          id: string
          name: string
          position: number
        }
        ComputedFields: never
        Insert: {
          color?: string
          description?: string
          details?: NonNullable<Json>
          id?: string
          name: string
          position?: number
        }
        Update: {
          color?: string
          description?: string
          details?: NonNullable<Json>
          id?: string
          name?: string
          position?: number
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      indicator_result: {
        Args: {
          i: Omit<
            Database["public"]["Tables"]["indicators"]["Row"],
            Database["public"]["Tables"]["indicators"]["ComputedFields"]
          >
        }
        Returns: number
      }
      platform_totals: { Args: { reference_year: number }; Returns: Json }
    }
    Enums: {
      app_role: "admin"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin"],
    },
  },
} as const
