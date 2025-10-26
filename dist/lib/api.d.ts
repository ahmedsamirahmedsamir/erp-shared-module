import { AxiosInstance, AxiosRequestConfig } from 'axios';
declare const api: AxiosInstance;
export declare const apiClient: {
    get: <T = any>(url: string, config?: AxiosRequestConfig) => Promise<T>;
    post: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => Promise<T>;
    put: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => Promise<T>;
    patch: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => Promise<T>;
    delete: <T = any>(url: string, config?: AxiosRequestConfig) => Promise<T>;
};
export { api };
export default api;
//# sourceMappingURL=api.d.ts.map