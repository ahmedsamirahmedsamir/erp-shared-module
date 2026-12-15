import { ZodSchema } from 'zod';
export declare function useModuleForm<TFormData>(options: {
    defaultValues?: TFormData;
    onSubmit: (values: TFormData) => void | Promise<void>;
    validationSchema?: ZodSchema<TFormData>;
}): import("@tanstack/react-form").ReactFormExtendedApi<any, import("@tanstack/form-core").FormValidateOrFn<any> | undefined, ZodSchema<TFormData>, import("@tanstack/form-core").FormAsyncValidateOrFn<any> | undefined, import("@tanstack/form-core").FormValidateOrFn<any> | undefined, import("@tanstack/form-core").FormAsyncValidateOrFn<any> | undefined, import("@tanstack/form-core").FormValidateOrFn<any> | undefined, import("@tanstack/form-core").FormAsyncValidateOrFn<any> | undefined, import("@tanstack/form-core").FormValidateOrFn<any> | undefined, import("@tanstack/form-core").FormAsyncValidateOrFn<any> | undefined, import("@tanstack/form-core").FormAsyncValidateOrFn<any> | undefined, unknown>;
//# sourceMappingURL=useForm.d.ts.map