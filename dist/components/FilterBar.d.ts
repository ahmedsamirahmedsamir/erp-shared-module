import React from 'react';
export interface FilterBarProps {
    searchValue?: string;
    onSearchChange?: (value: string) => void;
    onClear?: () => void;
    placeholder?: string;
    showFilter?: boolean;
    onFilterClick?: () => void;
    className?: string;
    children?: React.ReactNode;
}
export declare function FilterBar({ searchValue, onSearchChange, onClear, placeholder, showFilter, onFilterClick, className, children, }: FilterBarProps): React.JSX.Element;
//# sourceMappingURL=FilterBar.d.ts.map