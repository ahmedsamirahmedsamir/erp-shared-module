export type StatusVariant = 'success' | 'error' | 'warning' | 'info' | 'default' | 'active' | 'inactive' | 'pending' | 'completed' | 'cancelled';
export interface StatusBadgeProps {
    status: string;
    variant?: StatusVariant;
    className?: string;
}
export declare function StatusBadge({ status, variant, className }: StatusBadgeProps): import("react").JSX.Element;
//# sourceMappingURL=StatusBadge.d.ts.map