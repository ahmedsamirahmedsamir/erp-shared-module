import React from 'react';
import { LucideIcon } from 'lucide-react';
export interface Tab {
    id: string;
    label: string;
    icon?: LucideIcon;
    badge?: number | string;
    disabled?: boolean;
}
interface ModuleTabsProps {
    tabs: Tab[];
    activeTab: string;
    onTabChange: (tabId: string) => void;
    className?: string;
}
export declare function ModuleTabs({ tabs, activeTab, onTabChange, className }: ModuleTabsProps): React.JSX.Element;
interface TabPanelProps {
    children: React.ReactNode;
    activeTab: string;
    tabId: string;
    className?: string;
}
export declare function TabPanel({ children, activeTab, tabId, className }: TabPanelProps): React.JSX.Element | null;
export {};
//# sourceMappingURL=ModuleTabs.d.ts.map