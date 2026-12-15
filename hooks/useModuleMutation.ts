import { useMutation, UseMutationOptions, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { api } from '../utils/api'

interface ModuleMutationOptions<TData = any, TVariables = any> extends Omit<UseMutationOptions<TData, any, TVariables>, 'mutationFn'> {
  endpoint: string
  method?: 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  invalidateQueries?: string[]
  successMessage?: string
  errorMessage?: string
}

/**
 * Custom hook for module mutations with consistent error handling and toast notifications
 */
export function useModuleMutation<TData = any, TVariables = any>({
  endpoint,
  method = 'POST',
  invalidateQueries = [],
  successMessage,
  errorMessage,
  ...options
}: ModuleMutationOptions<TData, TVariables>) {
  const queryClient = useQueryClient()

  return useMutation<TData, any, TVariables>({
    ...options,
    mutationFn: async (variables: TVariables) => {
      let response
      
      switch (method) {
        case 'POST':
          response = await api.post(endpoint, variables)
          break
        case 'PUT':
          response = await api.put(endpoint, variables)
          break
        case 'PATCH':
          response = await api.patch(endpoint, variables)
          break
        case 'DELETE':
          const url = typeof variables === 'string' ? `${endpoint}/${encodeURIComponent(variables)}` : endpoint
          response = await api.delete(url)
          break
        default:
          throw new Error(`Unsupported method: ${method}`)
      }

      return response.data.data || response.data
    },
    onSuccess: (data, variables, result, context) => {
      // Invalidate specified queries
      invalidateQueries.forEach((queryKey) => {
        queryClient.invalidateQueries({ queryKey: [queryKey] })
      })

      // Show success toast
      if (successMessage) {
        toast.success(successMessage)
      }

      // Call custom onSuccess if provided
      options.onSuccess?.(data, variables, result, context)
    },
    onError: (error: any, variables, result, context) => {
      // Show error toast
      const message = errorMessage || error.response?.data?.error || error.message || 'An error occurred'
      toast.error(message)

      // Call custom onError if provided
      options.onError?.(error, variables, result, context)
    },
  })
}

/**
 * Hook for creating resources
 */
export function useCreateMutation<TData = any, TVariables = any>(
  endpoint: string,
  invalidateQueries?: string[],
  successMessage: string = 'Created successfully'
) {
  return useModuleMutation<TData, TVariables>({
    endpoint,
    method: 'POST',
    invalidateQueries,
    successMessage,
  })
}

/**
 * Hook for updating resources
 */
export function useUpdateMutation<TData = any, TVariables = any>(
  endpoint: string,
  invalidateQueries?: string[],
  successMessage: string = 'Updated successfully'
) {
  return useModuleMutation<TData, TVariables>({
    endpoint,
    method: 'PUT',
    invalidateQueries,
    successMessage,
  })
}

/**
 * Hook for deleting resources
 */
export function useDeleteMutation<TData = any>(
  endpoint: string,
  invalidateQueries?: string[],
  successMessage: string = 'Deleted successfully'
) {
  return useModuleMutation<TData, string | void>({
    endpoint,
    method: 'DELETE',
    invalidateQueries,
    successMessage,
  })
}

