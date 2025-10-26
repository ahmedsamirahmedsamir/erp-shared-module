export interface BaseEntity {
    id: string;
    created_at: string;
    updated_at: string;
}
export interface PaginatedResponse<T> {
    data: T[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}
export interface ApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
    error?: string;
}
export interface ApiError {
    message: string;
    code?: string;
    field?: string;
}
//# sourceMappingURL=index.d.ts.map