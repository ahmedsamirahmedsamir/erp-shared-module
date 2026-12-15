export interface ConfirmDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    variant?: 'danger' | 'warning' | 'info';
    isLoading?: boolean;
}
export declare function ConfirmDialog({ isOpen, onClose, onConfirm, title, message, confirmText, cancelText, variant, isLoading, }: ConfirmDialogProps): import("react").JSX.Element | null;
//# sourceMappingURL=ConfirmDialog.d.ts.map