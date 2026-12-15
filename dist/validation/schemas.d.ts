import { z } from 'zod';
export declare const emailSchema: z.ZodString;
export declare const phoneSchema: z.ZodString;
export declare const urlSchema: z.ZodString;
export declare const positiveNumberSchema: z.ZodNumber;
export declare const nonNegativeNumberSchema: z.ZodNumber;
export declare const currencySchema: z.ZodNumber;
export declare const percentageSchema: z.ZodNumber;
export declare const dateSchema: z.ZodString;
export declare const requiredString: z.ZodString;
export declare const optionalString: z.ZodOptional<z.ZodString>;
export declare const nameFieldSchema: z.ZodString;
export declare const descriptionFieldSchema: z.ZodOptional<z.ZodString>;
export declare const statusSchema: z.ZodEnum<{
    active: "active";
    inactive: "inactive";
    draft: "draft";
    archived: "archived";
}>;
export declare const paginationSchema: z.ZodObject<{
    page: z.ZodNumber;
    limit: z.ZodNumber;
    total: z.ZodNumber;
    totalPages: z.ZodNumber;
}, z.core.$strip>;
export declare const baseEntitySchema: z.ZodObject<{
    id: z.ZodString;
    created_at: z.ZodString;
    updated_at: z.ZodString;
}, z.core.$strip>;
//# sourceMappingURL=schemas.d.ts.map