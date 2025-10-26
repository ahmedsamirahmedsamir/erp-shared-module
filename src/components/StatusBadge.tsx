import React from 'react'
import { cn } from '../lib/utils'

export type StatusVariant = 
  | 'success' 
  | 'error' 
  | 'warning' 
  | 'info' 
  | 'default'
  | 'active'
  | 'inactive'
  | 'pending'
  | 'completed'
  | 'cancelled'

export interface StatusBadgeProps {
  status: string
  variant?: StatusVariant
  className?: string
}

const variantStyles: Record<StatusVariant, string> = {
  success: 'bg-green-100 text-green-800',
  error: 'bg-red-100 text-red-800',
  warning: 'bg-yellow-100 text-yellow-800',
  info: 'bg-blue-100 text-blue-800',
  default: 'bg-gray-100 text-gray-800',
  active: 'bg-green-100 text-green-800',
  inactive: 'bg-gray-100 text-gray-800',
  pending: 'bg-yellow-100 text-yellow-800',
  completed: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
}

const statusToVariant: Record<string, StatusVariant> = {
  active: 'active',
  inactive: 'inactive',
  pending: 'pending',
  completed: 'completed',
  cancelled: 'cancelled',
  success: 'success',
  error: 'error',
  warning: 'warning',
  failed: 'error',
  draft: 'warning',
  published: 'success',
  archived: 'inactive',
}

export function StatusBadge({ status, variant, className }: StatusBadgeProps) {
  const normalizedStatus = status.toLowerCase()
  const badgeVariant = variant || statusToVariant[normalizedStatus] || 'default'
  
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        variantStyles[badgeVariant],
        className
      )}
    >
      {status}
    </span>
  )
}

