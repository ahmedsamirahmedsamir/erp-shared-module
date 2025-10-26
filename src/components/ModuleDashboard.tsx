import React, { useState } from 'react'
import { LucideIcon } from 'lucide-react'
import { ModuleTabs, TabPanel } from './ModuleTabs'

export interface KPICard {
  id: string
  label: string
  value: string | number
  icon: LucideIcon
  trend?: {
    value: number
    direction: 'up' | 'down'
  }
  color?: 'blue' | 'green' | 'red' | 'yellow' | 'purple' | 'orange'
}

export interface ModuleAction {
  id: string
  label: string
  icon: LucideIcon
  onClick: () => void
  variant?: 'primary' | 'secondary'
  hidden?: boolean
}

export interface ModuleTabContent {
  id: string
  label: string
  icon?: LucideIcon
  badge?: number | string
  content: React.ReactNode
  disabled?: boolean
}

interface ModuleDashboardProps {
  title: string
  icon?: LucideIcon
  description?: string
  kpis?: KPICard[]
  actions?: ModuleAction[]
  tabs: ModuleTabContent[]
  defaultTab?: string
  headerExtra?: React.ReactNode
}

export function ModuleDashboard({
  title,
  icon: Icon,
  description,
  kpis = [],
  actions = [],
  tabs,
  defaultTab,
  headerExtra,
}: ModuleDashboardProps) {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id)

  const getColorClasses = (color: KPICard['color'] = 'blue') => {
    const colors = {
      blue: 'text-blue-600 bg-blue-50',
      green: 'text-green-600 bg-green-50',
      red: 'text-red-600 bg-red-50',
      yellow: 'text-yellow-600 bg-yellow-50',
      purple: 'text-purple-600 bg-purple-50',
      orange: 'text-orange-600 bg-orange-50',
    }
    return colors[color]
  }

  const visibleActions = actions.filter(action => !action.hidden)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-6 py-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              {Icon && <Icon className="h-8 w-8 text-blue-600 mr-3" />}
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
                {description && (
                  <p className="text-sm text-gray-600 mt-1">{description}</p>
                )}
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              {headerExtra}
              {visibleActions.map((action) => {
                const ActionIcon = action.icon
                return (
                  <button
                    key={action.id}
                    onClick={action.onClick}
                    className={`flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                      action.variant === 'primary'
                        ? 'text-white bg-blue-600 hover:bg-blue-700'
                        : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <ActionIcon className="h-4 w-4 mr-2" />
                    {action.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* KPI Cards */}
          {kpis.length > 0 && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {kpis.map((kpi) => {
                const KPIIcon = kpi.icon
                return (
                  <div key={kpi.id} className="bg-white rounded-lg border border-gray-200 p-4">
                    <div className="flex items-center">
                      <div className={`p-3 rounded-lg ${getColorClasses(kpi.color)}`}>
                        <KPIIcon className="h-6 w-6" />
                      </div>
                      <div className="ml-4 flex-1">
                        <p className="text-sm font-medium text-gray-500">{kpi.label}</p>
                        <div className="flex items-baseline">
                          <p className="text-2xl font-semibold text-gray-900">{kpi.value}</p>
                          {kpi.trend && (
                            <span className={`ml-2 text-sm font-medium ${
                              kpi.trend.direction === 'up' ? 'text-green-600' : 'text-red-600'
                            }`}>
                              {kpi.trend.direction === 'up' ? '↑' : '↓'} {Math.abs(kpi.trend.value)}%
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Tabs */}
        <ModuleTabs
          tabs={tabs.map(tab => ({
            id: tab.id,
            label: tab.label,
            icon: tab.icon,
            badge: tab.badge,
            disabled: tab.disabled,
          }))}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          className="px-6"
        />
      </div>

      {/* Tab Content */}
      <div className="px-6">
        {tabs.map((tab) => (
          <TabPanel key={tab.id} activeTab={activeTab} tabId={tab.id}>
            {tab.content}
          </TabPanel>
        ))}
      </div>
    </div>
  )
}

