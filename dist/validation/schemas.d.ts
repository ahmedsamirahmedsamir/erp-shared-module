import { z } from 'zod';
export declare const emailSchema: z.ZodString;
export declare const phoneSchema: z.ZodString;
export declare const urlSchema: z.ZodString;
export declare const positiveNumberSchema: z.ZodNumber;
export declare const nonNegativeNumberSchema: z.ZodNumber;
export declare const currencySchema: z.ZodNumber;
export declare const percentageSchema: z.ZodNumber;
export declare const dateSchema: z.ZodEffects<z.ZodString, string, string>;
export declare const requiredString: z.ZodString;
export declare const optionalString: z.ZodOptional<z.ZodString>;
export declare const nameFieldSchema: z.ZodString;
export declare const descriptionFieldSchema: z.ZodOptional<z.ZodString>;
export declare const statusSchema: z.ZodEnum<["active", "inactive", "draft", "archived"]>;
export declare const paginationSchema: z.ZodObject<{
    page: z.ZodNumber;
    limit: z.ZodNumber;
    total: z.ZodNumber;
    totalPages: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}, {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}>;
export declare const baseEntitySchema: z.ZodObject<{
    id: z.ZodString;
    created_at: z.ZodEffects<z.ZodString, string, string>;
    updated_at: z.ZodEffects<z.ZodString, string, string>;
}, "strip", z.ZodTypeAny, {
    id: string;
    created_at: string;
    updated_at: string;
}, {
    id: string;
    created_at: string;
    updated_at: string;
}>;
//# sourceMappingURL=schemas.d.ts.map