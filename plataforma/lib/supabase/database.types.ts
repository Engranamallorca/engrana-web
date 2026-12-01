
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  
  "public": {
          Tables: {
            "admin_notifications": {
                  Row: {
                    "created_at": string,"emailed_at": string | null,"id": string,"organization_id": string | null,"payload": NonNullable<Json>,"pushed_at": string | null,"read_at": string | null,"type": Database["public"]['Enums']["admin_notification_type"]
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"emailed_at"?: string | null,"id"?: string,"organization_id"?: string | null,"payload"?: NonNullable<Json>,"pushed_at"?: string | null,"read_at"?: string | null,"type": Database["public"]['Enums']["admin_notification_type"]
                  }
                  Update: {
                    "created_at"?: string,"emailed_at"?: string | null,"id"?: string,"organization_id"?: string | null,"payload"?: NonNullable<Json>,"pushed_at"?: string | null,"read_at"?: string | null,"type"?: Database["public"]['Enums']["admin_notification_type"]
                  }
                  Relationships: [
                    {
      foreignKeyName: "admin_notifications_organization_id_fkey"
      columns: ["organization_id"]
isOneToOne: false
      referencedRelation: "organizations"
      referencedColumns: ["id"]
    }
                  ]
                },"audit_log": {
                  Row: {
                    "action": string,"actor_user_id": string | null,"created_at": string,"details": NonNullable<Json>,"id": number,"organization_id": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "action": string,"actor_user_id"?: string | null,"created_at"?: string,"details"?: NonNullable<Json>,"id"?: never,"organization_id"?: string | null
                  }
                  Update: {
                    "action"?: string,"actor_user_id"?: string | null,"created_at"?: string,"details"?: NonNullable<Json>,"id"?: never,"organization_id"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "audit_log_organization_id_fkey"
      columns: ["organization_id"]
isOneToOne: false
      referencedRelation: "organizations"
      referencedColumns: ["id"]
    }
                  ]
                },"companies": {
                  Row: {
                    "consent_basis": Database["public"]['Enums']["consent_basis"] | null,"country": string | null,"created_at": string,"created_by": string | null,"domain": string | null,"email": string | null,"email_normalized": string | null,"id": string,"name": string,"organization_id": string,"owner_user_id": string | null,"phone": string | null,"phone_normalized": string | null,"region": string | null,"sector": string | null,"source": string | null,"tax_id": string | null,"tax_id_normalized": string | null,"updated_at": string,"website": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "consent_basis"?: Database["public"]['Enums']["consent_basis"] | null,"country"?: string | null,"created_at"?: string,"created_by"?: string | null,"domain"?: never,"email"?: string | null,"email_normalized"?: never,"id"?: string,"name": string,"organization_id": string,"owner_user_id"?: string | null,"phone"?: string | null,"phone_normalized"?: string | null,"region"?: string | null,"sector"?: string | null,"source"?: string | null,"tax_id"?: string | null,"tax_id_normalized"?: never,"updated_at"?: string,"website"?: string | null
                  }
                  Update: {
                    "consent_basis"?: Database["public"]['Enums']["consent_basis"] | null,"country"?: string | null,"created_at"?: string,"created_by"?: string | null,"domain"?: never,"email"?: string | null,"email_normalized"?: never,"id"?: string,"name"?: string,"organization_id"?: string,"owner_user_id"?: string | null,"phone"?: string | null,"phone_normalized"?: string | null,"region"?: string | null,"sector"?: string | null,"source"?: string | null,"tax_id"?: string | null,"tax_id_normalized"?: never,"updated_at"?: string,"website"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "companies_organization_id_fkey"
      columns: ["organization_id"]
isOneToOne: false
      referencedRelation: "organizations"
      referencedColumns: ["id"]
    }
                  ]
                },"contacts": {
                  Row: {
                    "company_id": string | null,"consent_basis": Database["public"]['Enums']["consent_basis"] | null,"created_at": string,"created_by": string | null,"email": string | null,"email_normalized": string | null,"id": string,"name": string,"organization_id": string,"owner_user_id": string | null,"phone": string | null,"phone_normalized": string | null,"role": string | null,"source": string | null,"unsubscribed_at": string | null,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "company_id"?: string | null,"consent_basis"?: Database["public"]['Enums']["consent_basis"] | null,"created_at"?: string,"created_by"?: string | null,"email"?: string | null,"email_normalized"?: never,"id"?: string,"name": string,"organization_id": string,"owner_user_id"?: string | null,"phone"?: string | null,"phone_normalized"?: string | null,"role"?: string | null,"source"?: string | null,"unsubscribed_at"?: string | null,"updated_at"?: string
                  }
                  Update: {
                    "company_id"?: string | null,"consent_basis"?: Database["public"]['Enums']["consent_basis"] | null,"created_at"?: string,"created_by"?: string | null,"email"?: string | null,"email_normalized"?: never,"id"?: string,"name"?: string,"organization_id"?: string,"owner_user_id"?: string | null,"phone"?: string | null,"phone_normalized"?: string | null,"role"?: string | null,"source"?: string | null,"unsubscribed_at"?: string | null,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "contacts_company_id_fkey"
      columns: ["company_id"]
isOneToOne: false
      referencedRelation: "companies"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "contacts_organization_id_fkey"
      columns: ["organization_id"]
isOneToOne: false
      referencedRelation: "organizations"
      referencedColumns: ["id"]
    }
                  ]
                },"invitations": {
                  Row: {
                    "accepted_at": string | null,"created_at": string,"email": string,"expires_at": string,"id": string,"invited_by": string | null,"organization_id": string,"role": Database["public"]['Enums']["member_role"],"token": string
                  }
                  ComputedFields: never
                  Insert: {
                    "accepted_at"?: string | null,"created_at"?: string,"email": string,"expires_at"?: string,"id"?: string,"invited_by"?: string | null,"organization_id": string,"role"?: Database["public"]['Enums']["member_role"],"token"?: string
                  }
                  Update: {
                    "accepted_at"?: string | null,"created_at"?: string,"email"?: string,"expires_at"?: string,"id"?: string,"invited_by"?: string | null,"organization_id"?: string,"role"?: Database["public"]['Enums']["member_role"],"token"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "invitations_organization_id_fkey"
      columns: ["organization_id"]
isOneToOne: false
      referencedRelation: "organizations"
      referencedColumns: ["id"]
    }
                  ]
                },"memberships": {
                  Row: {
                    "created_at": string,"id": string,"organization_id": string,"role": Database["public"]['Enums']["member_role"],"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"id"?: string,"organization_id": string,"role"?: Database["public"]['Enums']["member_role"],"user_id": string
                  }
                  Update: {
                    "created_at"?: string,"id"?: string,"organization_id"?: string,"role"?: Database["public"]['Enums']["member_role"],"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "memberships_organization_id_fkey"
      columns: ["organization_id"]
isOneToOne: false
      referencedRelation: "organizations"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "memberships_user_profile_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"modules": {
                  Row: {
                    "description": NonNullable<Json>,"is_active": boolean,"key": string,"name": NonNullable<Json>,"sort_order": number
                  }
                  ComputedFields: never
                  Insert: {
                    "description"?: NonNullable<Json>,"is_active"?: boolean,"key": string,"name": NonNullable<Json>,"sort_order"?: number
                  }
                  Update: {
                    "description"?: NonNullable<Json>,"is_active"?: boolean,"key"?: string,"name"?: NonNullable<Json>,"sort_order"?: number
                  }
                  Relationships: [
                    
                  ]
                },"organization_modules": {
                  Row: {
                    "cancel_at_period_end": boolean,"created_at": string,"current_period_end": string | null,"module_key": string,"organization_id": string,"seats": number,"source": Database["public"]['Enums']["module_source"],"status": Database["public"]['Enums']["module_status"],"stripe_price_id": string | null,"stripe_subscription_item_id": string | null,"trial_ends_at": string | null,"unit_amount_cents": number | null,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "cancel_at_period_end"?: boolean,"created_at"?: string,"current_period_end"?: string | null,"module_key": string,"organization_id": string,"seats"?: number,"source": Database["public"]['Enums']["module_source"],"status": Database["public"]['Enums']["module_status"],"stripe_price_id"?: string | null,"stripe_subscription_item_id"?: string | null,"trial_ends_at"?: string | null,"unit_amount_cents"?: number | null,"updated_at"?: string
                  }
                  Update: {
                    "cancel_at_period_end"?: boolean,"created_at"?: string,"current_period_end"?: string | null,"module_key"?: string,"organization_id"?: string,"seats"?: number,"source"?: Database["public"]['Enums']["module_source"],"status"?: Database["public"]['Enums']["module_status"],"stripe_price_id"?: string | null,"stripe_subscription_item_id"?: string | null,"trial_ends_at"?: string | null,"unit_amount_cents"?: number | null,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "organization_modules_module_key_fkey"
      columns: ["module_key"]
isOneToOne: false
      referencedRelation: "modules"
      referencedColumns: ["key"]
    },{
      foreignKeyName: "organization_modules_organization_id_fkey"
      columns: ["organization_id"]
isOneToOne: false
      referencedRelation: "organizations"
      referencedColumns: ["id"]
    }
                  ]
                },"organizations": {
                  Row: {
                    "canceled_at": string | null,"country": string,"created_at": string,"created_by": string | null,"grace_until": string | null,"id": string,"locale": string,"name": string,"scheduled_deletion_at": string | null,"slug": string,"status": Database["public"]['Enums']["org_status"],"stripe_customer_id": string | null,"stripe_subscription_id": string | null,"timezone": string,"updated_at": string,"vat_id": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "canceled_at"?: string | null,"country": string,"created_at"?: string,"created_by"?: string | null,"grace_until"?: string | null,"id"?: string,"locale"?: string,"name": string,"scheduled_deletion_at"?: string | null,"slug": string,"status"?: Database["public"]['Enums']["org_status"],"stripe_customer_id"?: string | null,"stripe_subscription_id"?: string | null,"timezone"?: string,"updated_at"?: string,"vat_id"?: string | null
                  }
                  Update: {
                    "canceled_at"?: string | null,"country"?: string,"created_at"?: string,"created_by"?: string | null,"grace_until"?: string | null,"id"?: string,"locale"?: string,"name"?: string,"scheduled_deletion_at"?: string | null,"slug"?: string,"status"?: Database["public"]['Enums']["org_status"],"stripe_customer_id"?: string | null,"stripe_subscription_id"?: string | null,"timezone"?: string,"updated_at"?: string,"vat_id"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"profiles": {
                  Row: {
                    "created_at": string,"email": string | null,"full_name": string | null,"id": string,"is_superadmin": boolean,"locale": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"email"?: string | null,"full_name"?: string | null,"id": string,"is_superadmin"?: boolean,"locale"?: string,"updated_at"?: string
                  }
                  Update: {
                    "created_at"?: string,"email"?: string | null,"full_name"?: string | null,"id"?: string,"is_superadmin"?: boolean,"locale"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"push_subscriptions": {
                  Row: {
                    "auth": string,"created_at": string,"endpoint": string,"id": string,"p256dh": string,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "auth": string,"created_at"?: string,"endpoint": string,"id"?: string,"p256dh": string,"user_id": string
                  }
                  Update: {
                    "auth"?: string,"created_at"?: string,"endpoint"?: string,"id"?: string,"p256dh"?: string,"user_id"?: string
                  }
                  Relationships: [
                    
                  ]
                },"stripe_events": {
                  Row: {
                    "event_id": string,"processed_at": string,"type": string
                  }
                  ComputedFields: never
                  Insert: {
                    "event_id": string,"processed_at"?: string,"type": string
                  }
                  Update: {
                    "event_id"?: string,"processed_at"?: string,"type"?: string
                  }
                  Relationships: [
                    
                  ]
                }
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "accept_invitation":
{ Args: { "p_token": string }; Returns: {
              "canceled_at": string | null,
"country": string,
"created_at": string,
"created_by": string | null,
"grace_until": string | null,
"id": string,
"locale": string,
"name": string,
"scheduled_deletion_at": string | null,
"slug": string,
"status": Database["public"]['Enums']["org_status"],
"stripe_customer_id": string | null,
"stripe_subscription_id": string | null,
"timezone": string,
"updated_at": string,
"vat_id": string | null
            }
                          SetofOptions: {
        from: "*"
        to: "organizations"
        isOneToOne: true
        isSetofReturn: false
      } },
"billing_daily_maintenance":
{ Args: Record<PropertyKey, never>; Returns: Json
                           },
"call_reconcile_endpoint":
{ Args: Record<PropertyKey, never>; Returns: undefined
                           },
"create_organization":
{ Args: { "p_country": string,"p_locale"?: string,"p_name": string,"p_slug": string,"p_timezone"?: string,"p_vat_id"?: string }; Returns: {
              "canceled_at": string | null,
"country": string,
"created_at": string,
"created_by": string | null,
"grace_until": string | null,
"id": string,
"locale": string,
"name": string,
"scheduled_deletion_at": string | null,
"slug": string,
"status": Database["public"]['Enums']["org_status"],
"stripe_customer_id": string | null,
"stripe_subscription_id": string | null,
"timezone": string,
"updated_at": string,
"vat_id": string | null
            }
                          SetofOptions: {
        from: "*"
        to: "organizations"
        isOneToOne: true
        isSetofReturn: false
      } },
"get_invitation":
{ Args: { "p_token": string }; Returns: {
              "accepted": boolean,"email": string,"expires_at": string,"organization_name": string,"role": Database["public"]['Enums']["member_role"]
            }[]
                           },
"get_seat_usage":
{ Args: { "org_id": string }; Returns: {
              "seat_limit": number,"used": number
            }[]
                           },
"has_module":
{ Args: { "org_id": string,"p_module_key": string }; Returns: boolean
                           },
"has_role":
{ Args: { "org_id": string,"roles": (Database["public"]['Enums']["member_role"])[] }; Returns: boolean
                           },
"is_member":
{ Args: { "org_id": string }; Returns: boolean
                           },
"is_superadmin":
{ Args: Record<PropertyKey, never>; Returns: boolean
                           },
"module_row_enabled":
{ Args: { "p_grace_until": string,"p_org_status": Database["public"]['Enums']["org_status"],"p_status": Database["public"]['Enums']["module_status"],"p_trial_ends_at": string }; Returns: boolean
                           },
"normalize_domain":
{ Args: { "v": string }; Returns: string
                           },
"normalize_tax_id":
{ Args: { "v": string }; Returns: string
                           },
"org_access_ok":
{ Args: { "p_grace_until": string,"p_status": Database["public"]['Enums']["org_status"] }; Returns: boolean
                           },
"org_writable":
{ Args: { "org_id": string }; Returns: boolean
                           },
"seat_limit":
{ Args: { "org_id": string }; Returns: number
                           },
"seats_used":
{ Args: { "org_id": string }; Returns: number
                           }
          }
          Enums: {
            "admin_notification_type": "new_sale"|"module_added"|"payment_failed"|"locked"|"reactivated"|"canceled","consent_basis": "legitimate_interest"|"consent"|"contract"|"public_source"|"other","member_role": "owner"|"admin"|"sales"|"manager","module_source": "stripe"|"manual","module_status": "active"|"trialing"|"past_due"|"locked"|"canceled","org_status": "active"|"past_due"|"locked"|"canceled"
          }
          CompositeTypes: {
            [_ in never]: never
          }
        }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
  ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
      Row: infer R
    }
    ? R
    : never
  : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
  ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
  : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
  ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  "public": {
          Enums: {
            "admin_notification_type": ["new_sale", "module_added", "payment_failed", "locked", "reactivated", "canceled"],"consent_basis": ["legitimate_interest", "consent", "contract", "public_source", "other"],"member_role": ["owner", "admin", "sales", "manager"],"module_source": ["stripe", "manual"],"module_status": ["active", "trialing", "past_due", "locked", "canceled"],"org_status": ["active", "past_due", "locked", "canceled"]
          }
        }
} as const
