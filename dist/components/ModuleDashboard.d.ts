import React from 'react';
import { LucideIcon } from 'lucide-react';
export interface KPICard {
    id: string;
    label: string;
    value: string | number;
    icon: LucideIcon;
    trend?: {
        value: number;
        direction: 'up' | 'down';
    };
    color?: 'blue' | 'green' | 'red' | 'yellow' | 'purple' | 'orange';
}
export interface ModuleAction {
    id: string;
    label: string;
    icon: LucideIcon;
    onClick: () => void;
    variant?: 'primary' | 'secondary';
    hidden?: boolean;
}
export interface ModuleTabContent {
    id: string;
    label: string;
    icon?: LucideIcon;
    badge?: number | string;
    content: React.ReactNode;
    disabled?: boolean;
}
interface ModuleDashboardProps {
    title: string;
    icon?: LucideIcon;
    description?: string;
    kpis?: KPICard[];
    actions?: ModuleAction[];
    tabs: ModuleTabContent[];
    defaultTab?: string;
    headerExtra?: React.ReactNode;
}
export declare function ModuleDashboard({ title, icon: Icon, description, kpis, actions, tabs, defaultTab, headerExtra, }: ModuleDashboardProps): React.JSX.Element;
export {};
//# sourceMappingURL=ModuleDashboard.d.ts.map