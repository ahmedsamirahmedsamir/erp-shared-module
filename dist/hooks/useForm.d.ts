import { ZodSchema } from 'zod';
export declare function useModuleForm<TFormData>(options: {
    defaultValues?: TFormData;
    onSubmit: (values: TFormData) => void | Promise<void>;
    validationSchema?: ZodSchema<TFormData>;
}): import("@tanstack/form-core").FormApi<any, undefined> & import("@tanstack/react-form").ReactFormApi<any, undefined>;
//# sourceMappingURL=useForm.d.ts.map