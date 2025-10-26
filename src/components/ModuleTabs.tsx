import React from 'react'
import { LucideIcon } from 'lucide-react'

export interface Tab {
  id: string
  label: string
  icon?: LucideIcon
  badge?: number | string
  disabled?: boolean
}

interface ModuleTabsProps {
  tabs: Tab[]
  activeTab: string
  onTabChange: (tabId: string) => void
  className?: string
}

export function ModuleTabs({ tabs, activeTab, onTabChange, className = '' }: ModuleTabsProps) {
  return (
    <div className={`border-b border-gray-200 ${className}`}>
      <nav className="-mb-px flex space-x-8 overflow-x-auto" aria-label="Tabs">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id
          const Icon = tab.icon
          
          return (
            <button
              key={tab.id}
              onClick={() => !tab.disabled && onTabChange(tab.id)}
              disabled={tab.disabled}
              className={`
                flex items-center py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap
                ${isActive
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }
                ${tab.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                transition-colors duration-150
              `}
              aria-current={isActive ? 'page' : undefined}
            >
              {Icon && <Icon className="h-5 w-5 mr-2" />}
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span className={`ml-2 py-0.5 px-2 rounded-full text-xs font-medium ${
                  isActive
                    ? 'bg-blue-100 text-blue-600'
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  {tab.badge}
                </span>
              )}
            </button>
          )
        })}
      </nav>
    </div>
  )
}

// Tab Panel Component
interface TabPanelProps {
  children: React.ReactNode
  activeTab: string
  tabId: string
  className?: string
}

export function TabPanel({ children, activeTab, tabId, className = '' }: TabPanelProps) {
  if (activeTab !== tabId) return null
  
  return (
    <div className={`py-6 ${className}`} role="tabpanel">
      {children}
    </div>
  )
}

