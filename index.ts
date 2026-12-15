// Components
export { LoadingSpinner } from './components/LoadingSpinner'
export { ActionButtons } from './src/components/ActionButtons'
export { ConfirmDialog } from './src/components/ConfirmDialog'
export { EmptyState } from './src/components/EmptyState'
export { FilterBar } from './src/components/FilterBar'
export { StatusBadge } from './src/components/StatusBadge'
export { TabContainer } from './src/components/TabContainer'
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

