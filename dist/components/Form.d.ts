import React from 'react';
export interface FormProps extends React.FormHTMLAttributes<HTMLFormElement> {
    children: React.ReactNode;
    onSubmit: (e: React.FormEvent) => void;
}
export declare function Form({ children, onSubmit, className, ...props }: FormProps): React.JSX.Element;
//# sourceMappingURL=Form.d.ts.map