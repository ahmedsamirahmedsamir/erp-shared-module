import { UseQueryOptions, UseQueryResult } from '@tanstack/react-query';
export declare function useModuleQuery<T = any>(key: string | readonly unknown[], endpoint: string, options?: Omit<UseQueryOptions<T>, 'queryKey' | 'queryFn'>): UseQueryResult<T>;
export declare function useModuleQueryWithParams<T = any>(key: string | readonly unknown[], endpoint: string, params: Record<string, any>, options?: Omit<UseQueryOptions<T>, 'queryKey' | 'queryFn'>): UseQueryResult<T>;
//# sourceMappingURL=useQuery.d.ts.map