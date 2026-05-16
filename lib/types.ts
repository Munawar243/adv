export type UserRole = "ADMIN" | "MANAGER" | "SALES" | "USER"
export type LeadStatus = "NEW" | "CONTACTED" | "QUALIFIED" | "WON" | "LOST"
export type AuditStatus = "PENDING" | "SCHEDULED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED"
export type PriorityLevel = "LOW" | "MEDIUM" | "HIGH" | "URGENT"

export interface User {
  id: string
  name: string
  email: string
  phone?: string | null
  role: UserRole
  createdAt: Date
  updatedAt: Date
}

export interface Lead {
  id: string
  name: string
  email: string
  phone: string | null
  company: string | null
  message: string | null
  source: string | null
  status: LeadStatus
  assignedToId: string | null
  assignedTo?: User | null
  notes?: LeadNote[]
  createdAt: Date
  updatedAt: Date
}

export interface LeadNote {
  id: string
  leadId: string
  userId: string
  note: string
  user?: User
  createdAt: Date
}

export interface Audit {
  id: string
  firstName: string
  lastName: string
  email: string
  company: string | null
  phone: string | null
  message: string | null
  source: string | null
  status: AuditStatus
  priority: PriorityLevel
  createdAt: Date
  updatedAt: Date
}

export interface ActivityLog {
  id: string
  action: string
  details: string | null
  userId: string | null
  user?: User | null
  createdAt: Date
}

export interface Notification {
  id: string
  title: string
  message: string
  read: boolean
  userId: string
  createdAt: Date
}

export interface JWTPayload {
  userId: string
  email: string
  role: UserRole
}

export interface ApiResponse<T = unknown> {
  success: boolean
  message: string
  data?: T
  error?: string
}

export interface DashboardStats {
  totalLeads: number
  newLeads: number
  qualifiedLeads: number
  wonLeads: number
  totalAudits: number
  pendingAudits: number
  totalUsers: number
  conversionRate: number
}
