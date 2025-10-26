import { z } from 'zod'

// Common validation schemas

export const emailSchema = z.string().email('Invalid email address')

export const phoneSchema = z.string().regex(/^\+?[1-9]\d{1,14}$/, 'Invalid phone number')

export const urlSchema = z.string().url('Invalid URL')

export const positiveNumberSchema = z.number().positive('Must be a positive number')

export const nonNegativeNumberSchema = z.number().nonnegative('Must be zero or positive')

export const currencySchema = z.number().nonnegative('Amount must be zero or positive')

export const percentageSchema = z.number().min(0).max(100, 'Must be between 0 and 100')

export const dateSchema = z.string().refine((val) => !isNaN(Date.parse(val)), {
  message: 'Invalid date',
})

export const requiredString = z.string().min(1, 'This field is required')

export const optionalString = z.string().optional()

// Reusable field schemas
export const nameFieldSchema = z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name must be less than 100 characters')

export const descriptionFieldSchema = z.string().max(500, 'Description must be less than 500 characters').optional()

export const statusSchema = z.enum(['active', 'inactive', 'draft', 'archived'])

// Common entity schemas
export const paginationSchema = z.object({
  page: z.number().int().positive(),
  limit: z.number().int().positive().max(100),
  total: z.number().int().nonnegative(),
  totalPages: z.number().int().nonnegative(),
})

export const baseEntitySchema = z.object({
  id: z.string().uuid(),
  created_at: dateSchema,
  updated_at: dateSchema,
})

