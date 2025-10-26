import { useQuery as useTanStackQuery, UseQueryOptions, UseQueryResult } from '@tanstack/react-query'
import { api } from '../lib/api'
import { ApiResponse } from '../types'

export function useModuleQuery<T = any>(
  key: string | readonly unknown[],
  endpoint: string,
  options?: Omit<UseQueryOptions<T>, 'queryKey' | 'queryFn'>
): UseQueryResult<T> {
  return useTanStackQuery({
    queryKey: Array.isArray(key) ? key : [key],
    queryFn: async () => {
      const response = await api.get<ApiResponse<T>>(endpoint)
      return response.data.data
    },
    ...options,
  })
}

export function useModuleQueryWithParams<T = any>(
  key: string | readonly unknown[],
  endpoint: string,
  params: Record<string, any>,
  options?: Omit<UseQueryOptions<T>, 'queryKey' | 'queryFn'>
): UseQueryResult<T> {
  return useTanStackQuery({
    queryKey: Array.isArray(key) ? [...key, params] : [key, params],
    queryFn: async () => {
      const searchParams = new URLSearchParams()
      Object.entries(params).forEach(([k, v]) => {
        if (v !== undefined && v !== null && v !== '') {
          searchParams.append(k, String(v))
        }
      })
      const url = `${endpoint}?${searchParams.toString()}`
      const response = await api.get<ApiResponse<T>>(url)
      return response.data.data
    },
    ...options,
  })
}

