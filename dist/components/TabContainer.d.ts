import React from 'react';
export interface Tab {
    id: string;
    label: string;
    icon?: React.ComponentType<{
        className?: string;
    }>;
    content: React.ReactNode;
}
export interface TabContainerProps {
    tabs: Tab[];
    defaultTab?: string;
    className?: string;
    onTabChange?: (tabId: string) => void;
    urlParam?: string;
}
export declare function TabContainer({ tabs, defaultTab, className, onTabChange, urlParam, }: TabContainerProps): React.JSX.Element;
//# sourceMappingURL=TabContainer.d.ts.map