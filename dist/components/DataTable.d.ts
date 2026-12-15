import React from 'react';
import { ColumnDef } from '@tanstack/react-table';
export interface DataTableProps<T> {
    data: T[];
    columns: ColumnDef<T>[];
    enableVirtualization?: boolean;
    enablePagination?: boolean;
    enableSorting?: boolean;
    enableFiltering?: boolean;
    enableExport?: boolean;
    pageSize?: number;
    className?: string;
    isLoading?: boolean;
}
export declare function DataTable<T>({ data, columns, enableVirtualization, enablePagination, enableSorting, enableFiltering, enableExport, pageSize, className, isLoading, }: DataTableProps<T>): React.JSX.Element;
//# sourceMappingURL=DataTable.d.ts.map