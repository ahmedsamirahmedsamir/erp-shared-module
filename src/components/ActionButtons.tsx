import React from 'react'
import { Eye, Edit, Trash2, MoreHorizontal } from 'lucide-react'
import { cn } from '../lib/utils'

export interface ActionButtonsProps {
  onView?: () => void
  onEdit?: () => void
  onDelete?: () => void
  onMore?: () => void
  showView?: boolean
  showEdit?: boolean
  showDelete?: boolean
  showMore?: boolean
  className?: string
}

export function ActionButtons({
  onView,
  onEdit,
  onDelete,
  onMore,
  showView = true,
  showEdit = true,
  showDelete = true,
  showMore = false,
  className,
}: ActionButtonsProps) {
  return (
    <div className={cn('flex items-center space-x-2', className)}>
      {showView && onView && (
        <button
          onClick={onView}
          className="p-1 text-blue-600 hover:text-blue-800 transition-colors"
          title="View Details"
          type="button"
        >
          <Eye className="h-4 w-4" />
        </button>
      )}
      {showEdit && onEdit && (
        <button
          onClick={onEdit}
          className="p-1 text-green-600 hover:text-green-800 transition-colors"
          title="Edit"
          type="button"
        >
          <Edit className="h-4 w-4" />
        </button>
      )}
      {showDelete && onDelete && (
        <button
          onClick={onDelete}
          className="p-1 text-red-600 hover:text-red-800 transition-colors"
          title="Delete"
          type="button"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      )}
      {showMore && onMore && (
        <button
          onClick={onMore}
          className="p-1 text-gray-600 hover:text-gray-800 transition-colors"
          title="More Actions"
          type="button"
        >
          <MoreHorizontal className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}

