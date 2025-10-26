// Common types shared across modules

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export interface APIResponse<T> {
  success: boolean
  data: T
  error?: string
  message?: string
}

export interface BaseEntity {
  id: string
  created_at: string
  updated_at: string
}

export interface TenantEntity extends BaseEntity {
  tenant_id: string
}

export type Status = 'active' | 'inactive' | 'pending' | 'archived'

export interface SelectOption {
  value: string | number
  label: string
}

