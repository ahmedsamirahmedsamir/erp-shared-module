import { keepPreviousData, useQuery, UseQueryOptions, UseQueryResult } from '@tanstack/react-query'
import { api } from '../utils/api'

/**
 * Custom hook for module data queries with consistent error handling
 */
export function useModuleQuery<TData = any, TError = any>(
  queryKey: string[],
  endpoint: string,
  options?: Omit<UseQueryOptions<TData, TError>, 'queryKey' | 'queryFn'>
): UseQueryResult<TData, TError> {
  return useQuery<TData, TError>({
    queryKey,
    queryFn: async () => {
      const response = await api.get(endpoint)
      return response.data.data || response.data
    },
    staleTime: 5 * 60 * 1000, // 5 minutes default
    retry: (failureCount, error: any) => {
      // Don't retry on 4xx errors
      if (error?.response?.status >= 400 && error?.response?.status < 500) {
        return false
      }
      return failureCount < 3
    },
    ...options,
  } as UseQueryOptions<TData, TError>)
}

/**
 * Hook for paginated module queries
 */
export function usePaginatedModuleQuery<TData = any>(
  queryKey: string[],
  endpoint: string,
  page: number = 1,
  pageSize: number = 20,
  filters?: Record<string, any>
) {
  const params = new URLSearchParams({
    page: page.toString(),
    limit: pageSize.toString(),
    ...filters,
  })

  return useModuleQuery<TData>(
    [...queryKey, page.toString(), pageSize.toString(), JSON.stringify(filters)],
    `${endpoint}?${params}`,
    {
      placeholderData: keepPreviousData,
    }
  )
}

