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
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      ai_leads: {
        Row: {
          budget: string | null
          company: string | null
          conversation_summary: string | null
          created_at: string
          email: string
          id: string
          name: string
          phone: string | null
          question: string
          reason: string | null
          service: string | null
          source: string
          status: Database["public"]["Enums"]["lead_status"]
          website: string | null
        }
        ComputedFields: never
        Insert: {
          budget?: string | null
          company?: string | null
          conversation_summary?: string | null
          created_at?: string
          email: string
          id?: string
          name: string
          phone?: string | null
          question: string
          reason?: string | null
          service?: string | null
          source?: string
          status?: Database["public"]["Enums"]["lead_status"]
          website?: string | null
        }
        Update: {
          budget?: string | null
          company?: string | null
          conversation_summary?: string | null
          created_at?: string
          email?: string
          id?: string
          name?: string
          phone?: string | null
          question?: string
          reason?: string | null
          service?: string | null
          source?: string
          status?: Database["public"]["Enums"]["lead_status"]
          website?: string | null
        }
        Relationships: []
      }
      reviews: {
        Row: {
          avatar_url: string | null
          body: string
          country: string
          country_code: string
          created_at: string
          duration: string
          email: string | null
          id: string
          is_sample: boolean
          name: string
          price: string
          rating: number
          repeat_client: boolean
          service: string
          status: Database["public"]["Enums"]["review_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          body: string
          country?: string
          country_code?: string
          created_at?: string
          duration?: string
          email?: string | null
          id?: string
          is_sample?: boolean
          name: string
          price?: string
          rating: number
          repeat_client?: boolean
          service?: string
          status?: Database["public"]["Enums"]["review_status"]
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          body?: string
          country?: string
          country_code?: string
          created_at?: string
          duration?: string
          email?: string | null
          id?: string
          is_sample?: boolean
          name?: string
          price?: string
          rating?: number
          repeat_client?: boolean
          service?: string
          status?: Database["public"]["Enums"]["review_status"]
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      website_report_settings: {
        Row: {
          ga4_property_id: string | null
          id: string
          search_console_site: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ga4_property_id?: string | null
          id?: string
          search_console_site?: string | null
          updated_at?: string
        }
        Update: {
          ga4_property_id?: string | null
          id?: string
          search_console_site?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      website_report_snapshots: {
        Row: {
          payload: NonNullable<Json>
          refreshed_at: string
          report_key: string
        }
        ComputedFields: never
        Insert: {
          payload: NonNullable<Json>
          refreshed_at?: string
          report_key: string
        }
        Update: {
          payload?: NonNullable<Json>
          refreshed_at?: string
          report_key?: string
        }
        Relationships: []
      }
      website_seo_issue_states: {
        Row: {
          issue_key: string
          state: string
          updated_at: string
          updated_by: string
        }
        ComputedFields: never
        Insert: {
          issue_key: string
          state: string
          updated_at?: string
          updated_by: string
        }
        Update: {
          issue_key?: string
          state?: string
          updated_at?: string
          updated_by?: string
        }
        Relationships: []
      }
    }
    Views: {
      review_public_feed: {
        Row: {
          avatar_url: string | null
          body: string | null
          country: string | null
          country_code: string | null
          created_at: string | null
          duration: string | null
          id: string | null
          is_sample: boolean | null
          name: string | null
          price: string | null
          rating: number | null
          repeat_client: boolean | null
          service: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          body?: string | null
          country?: string | null
          country_code?: string | null
          created_at?: string | null
          duration?: string | null
          id?: string | null
          is_sample?: boolean | null
          name?: string | null
          price?: string | null
          rating?: number | null
          repeat_client?: boolean | null
          service?: string | null
        }
        Update: {
          avatar_url?: string | null
          body?: string | null
          country?: string | null
          country_code?: string | null
          created_at?: string | null
          duration?: string | null
          id?: string | null
          is_sample?: boolean | null
          name?: string | null
          price?: string | null
          rating?: number | null
          repeat_client?: boolean | null
          service?: string | null
        }
        Relationships: []
      }
      review_public_stats: {
        Row: {
          average: number | null
          s1: number | null
          s2: number | null
          s3: number | null
          s4: number | null
          s5: number | null
          total: number | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      get_public_reviews: {
        Args: { _limit?: number; _offset?: number }
        Returns: {
          avatar_url: string
          body: string
          country: string
          country_code: string
          created_at: string
          duration: string
          id: string
          is_sample: boolean
          name: string
          price: string
          rating: number
          repeat_client: boolean
          service: string
        }[]
      }
      get_review_stats: {
        Args: Record<PropertyKey, never>
        Returns: {
          average: number
          s1: number
          s2: number
          s3: number
          s4: number
          s5: number
          total: number
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
      lead_status:
        | "new"
        | "contacted"
        | "in_progress"
        | "completed"
        | "archived"
      review_status: "pending" | "approved" | "rejected"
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
      app_role: ["admin", "moderator", "user"],
      lead_status: ["new", "contacted", "in_progress", "completed", "archived"],
      review_status: ["pending", "approved", "rejected"],
    },
  },
} as const
