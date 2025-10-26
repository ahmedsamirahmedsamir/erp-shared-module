import { LucideIcon } from 'lucide-react';
export interface EmptyStateProps {
    icon?: LucideIcon;
    title: string;
    description?: string;
    action?: {
        label: string;
        onClick: () => void;
    };
    className?: string;
}
export declare function EmptyState({ icon: Icon, title, description, action, className, }: EmptyStateProps): any;
//# sourceMappingURL=EmptyState.d.ts.map