import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios';

const IS_DEV = import.meta.env.DEV;
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

// ─── Create Instance ────────────────────────────────────
const api = axios.create({
    baseURL: BASE_URL,
    timeout: 15_000,
    headers: { 'Content-Type': 'application/json' },
});

// ─── Request Interceptor ────────────────────────────────
api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    // Attach auth token
    const token = localStorage.getItem('mirror:auth-token');
    if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    // Dev logging
    if (IS_DEV) {
        console.log(
            `%c[API →]%c ${config.method?.toUpperCase()} ${config.url}`,
            'color: #818cf8; font-weight: bold;',
            'color: #94a3b8;'
        );
    }

    return config;
});

// ─── Response Interceptor with Retry ────────────────────
const MAX_RETRIES = 2;
const RETRY_DELAY = 1000;

api.interceptors.response.use(
    (response) => {
        if (IS_DEV) {
            console.log(
                `%c[API ←]%c ${response.status} ${response.config.url}`,
                'color: #34d399; font-weight: bold;',
                'color: #94a3b8;',
                response.data
            );
        }
        return response;
    },
    async (error: AxiosError) => {
        const config = error.config as InternalAxiosRequestConfig & { _retryCount?: number };

        // Retry on network errors or 5xx (not on 4xx client errors)
        if (
            config &&
            (!config._retryCount || config._retryCount < MAX_RETRIES) &&
            (!error.response || error.response.status >= 500)
        ) {
            config._retryCount = (config._retryCount || 0) + 1;

            if (IS_DEV) {
                console.warn(
                    `%c[API ↻]%c Retry ${config._retryCount}/${MAX_RETRIES} for ${config.url}`,
                    'color: #fbbf24; font-weight: bold;',
                    'color: #94a3b8;'
                );
            }

            await new Promise(resolve => setTimeout(resolve, RETRY_DELAY * config._retryCount!));
            return api(config);
        }

        // 401 → clear token and redirect
        if (error.response?.status === 401) {
            localStorage.removeItem('mirror:auth-token');
            if (window.location.pathname !== '/login') {
                window.location.href = '/login';
            }
        }

        if (IS_DEV) {
            console.error(
                `%c[API ✕]%c ${error.response?.status || 'NETWORK'} ${config?.url}`,
                'color: #ef4444; font-weight: bold;',
                'color: #94a3b8;',
                error.message
            );
        }

        return Promise.reject(error);
    }
);

export default api;
