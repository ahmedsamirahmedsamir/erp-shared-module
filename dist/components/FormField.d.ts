import React from 'react';
export interface FormFieldProps {
    label?: string;
    error?: string;
    required?: boolean;
    helpText?: string;
    children: React.ReactNode;
    className?: string;
}
export declare function FormField({ label, error, required, helpText, children, className, }: FormFieldProps): React.JSX.Element;
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    error?: boolean;
}
export declare function Input({ className, error, ...props }: InputProps): React.JSX.Element;
export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    error?: boolean;
}
export declare function Textarea({ className, error, ...props }: TextareaProps): React.JSX.Element;
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    error?: boolean;
    options: Array<{
        value: string;
        label: string;
    }>;
}
export declare function Select({ className, error, options, ...props }: SelectProps): React.JSX.Element;
//# sourceMappingURL=FormField.d.ts.map