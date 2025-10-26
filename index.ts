// Components
export { LoadingSpinner } from './components/LoadingSpinner'
export { DataTable } from './src/components/DataTable'
export { ModuleDashboard } from './src/components/ModuleDashboard'
export { ModuleTabs, TabPanel } from './src/components/ModuleTabs'
export type { KPICard, ModuleAction, ModuleTabContent } from './src/components/ModuleDashboard'
export type { Tab } from './src/components/ModuleTabs'

// Hooks
export { useModuleQuery, usePaginatedModuleQuery } from './hooks/useModuleQuery'
export {
  useModuleMutation,
  useCreateMutation,
  useUpdateMutation,
  useDeleteMutation,
} from './hooks/useModuleMutation'

// Utils
export { api, API, axiosInstance } from './utils/api'
export {
  formatCurrency,
  formatDate,
  formatDateTime,
  formatNumber,
  formatPercent,
  formatFileSize,
  formatPhone,
  truncate,
} from './utils/formatting'

// Types
export type { } from './types'

