import React from 'react'
import { Search, Filter, X } from 'lucide-react'
import { cn } from '../lib/utils'

export interface FilterBarProps {
  searchValue?: string
  onSearchChange?: (value: string) => void
  onClear?: () => void
  placeholder?: string
  showFilter?: boolean
  onFilterClick?: () => void
  className?: string
  children?: React.ReactNode
}

export function FilterBar({
  searchValue = '',
  onSearchChange,
  onClear,
  placeholder = 'Search...',
  showFilter = true,
  onFilterClick,
  className,
  children,
}: FilterBarProps) {
  return (
    <div className={cn('bg-white rounded-lg shadow-sm border p-4', className)}>
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        {/* Search Input */}
        {onSearchChange && (
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder={placeholder}
              value={searchValue}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        )}

        {/* Custom Filter Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          {children}
        </div>

        {/* Filter Button */}
        {showFilter && onFilterClick && (
          <button
            onClick={onFilterClick}
            className="flex items-center px-3 py-2 text-sm text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </button>
        )}

        {/* Clear Button */}
        {onClear && (searchValue || children) && (
          <button
            onClick={onClear}
            className="flex items-center px-3 py-2 text-sm text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <X className="h-4 w-4 mr-2" />
            Clear
          </button>
        )}
      </div>
    </div>
  )
}

