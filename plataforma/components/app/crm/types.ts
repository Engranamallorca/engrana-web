export interface CompanyRow {
  id: string;
  name: string;
  tax_id: string | null;
  website: string | null;
  domain: string | null;
  region: string | null;
  country: string | null;
  sector: string | null;
  phone: string | null;
  email: string | null;
  source: string | null;
  consent_basis: string | null;
  owner_user_id: string | null;
  created_at: string;
}

export interface ContactRow {
  id: string;
  name: string;
  company_id: string | null;
  company_name: string | null;
  email: string | null;
  phone: string | null;
  role: string | null;
  source: string | null;
  consent_basis: string | null;
  unsubscribed_at: string | null;
  created_at: string;
}

export interface CrmPermissions {
  canWrite: boolean;
  canDelete: boolean;
}
