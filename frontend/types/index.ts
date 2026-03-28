export type Role = 'MEMBER' | 'ADMIN';
export type MembershipStatus = 'PENDING' | 'ACTIVE' | 'EXPIRED' | 'CANCELLED';
export type PaymentStatus = 'PENDING' | 'SUCCESSFUL' | 'FAILED' | 'REFUNDED';

export interface User {
  id: string;
  full_name: string;
  email: string;
  role: Role;
  is_verified: boolean;
  created_at: string;
  profile?: AlumniProfile;
  memberships?: Membership[];
}

export interface AlumniProfile {
  id: string;
  user_id: string;
  graduation_year?: number;
  department?: string;
  occupation?: string;
  company?: string;
  country?: string;
  state_city?: string;
  bio?: string;
  profile_image_url?: string;
  phone_number?: string;
  linkedin_url?: string;
  user?: Partial<User>;
}

export interface MembershipPlan {
  id: string;
  name: string;
  amount: number;
  duration_in_months: number;
  badge_label: string;
  is_active: boolean;
}

export interface Membership {
  id: string;
  user_id: string;
  plan_id: string;
  status: MembershipStatus;
  start_date?: string;
  expiry_date?: string;
  badge_label?: string;
  created_at: string;
  plan?: MembershipPlan;
  payments?: Payment[];
}

export interface Payment {
  id: string;
  user_id: string;
  membership_id?: string;
  amount: number;
  currency: string;
  payment_provider: string;
  payment_reference: string;
  payment_status: PaymentStatus;
  paid_at?: string;
  created_at: string;
  membership?: Membership;
  user?: Partial<User>;
}

export interface AdminStats {
  totalMembers: number;
  activeMembers: number;
  expiredMembers: number;
  totalRevenue: number;
  recentPayments: Payment[];
}

export interface PaginatedResponse<T> {
  success: boolean;
  data?: T[];
  total?: number;
  page?: number;
  limit?: number;
}

