import { ApiError, ApiResponse } from '@todo/common';
import axios, { AxiosError, AxiosInstance, AxiosRequestConfig } from 'axios';
import toast from 'react-hot-toast';

// API client configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';
const REQUEST_TIMEOUT = 30000; // 30 seconds

/**
 * Custom error class for API errors
 */
export class ApiClientError extends Error {
  public readonly status: number;
  public readonly type: string;
  public readonly field?: string;
  public readonly details?: Record<string, any>;

  constructor(error: ApiError, status = 500) {
    super(error.message);
    this.name = 'ApiClientError';
    this.status = status;
    this.type = error.type;
    this.field = error.field;
    this.details = error.details;
  }
}

/**
 * Device and authentication management
 */
class AuthManager {
  private static readonly TOKEN_KEY = 'todo_auth_token';
  private static readonly DEVICE_ID_KEY = 'todo_device_id';

  static getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  static setToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  static removeToken(): void {
    localStorage.removeItem(this.TOKEN_KEY);
  }

  static getDeviceId(): string {
    let deviceId = localStorage.getItem(this.DEVICE_ID_KEY);
    if (!deviceId) {
      deviceId = crypto.randomUUID();
      localStorage.setItem(this.DEVICE_ID_KEY, deviceId);
    }
    return deviceId;
  }

  static clearAuth(): void {
    this.removeToken();
    // Keep device ID for potential re-authentication
  }
}

/**
 * API Client class for handling HTTP requests
 */
export class ApiClient {
  private axiosInstance: AxiosInstance;
  private isRefreshing = false;
  private failedQueue: Array<{
    resolve: (value?: any) => void;
    reject: (reason?: any) => void;
  }> = [];

  constructor() {
    this.axiosInstance = axios.create({
      baseURL: API_BASE_URL,
      timeout: REQUEST_TIMEOUT,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  private setupInterceptors(): void {
    // Request interceptor - add auth headers
    this.axiosInstance.interceptors.request.use(
      config => {
        const token = AuthManager.getToken();
        const deviceId = AuthManager.getDeviceId();

        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }

        if (deviceId) {
          config.headers['X-Device-ID'] = deviceId;
        }

        return config;
      },
      error => {
        return Promise.reject(error);
      },
    );

    // Response interceptor - handle errors and token refresh
    this.axiosInstance.interceptors.response.use(
      response => response,
      async (error: AxiosError) => {
        const originalRequest = error.config as AxiosRequestConfig & {
          _retry?: boolean;
        };

        // Handle 401 errors (token expired)
        if (error.response?.status === 401 && !originalRequest._retry) {
          if (this.isRefreshing) {
            // Queue the request while refreshing
            return new Promise((resolve, reject) => {
              this.failedQueue.push({ resolve, reject });
            })
              .then(token => {
                if (originalRequest.headers) {
                  originalRequest.headers.Authorization = `Bearer ${token}`;
                }
                return this.axiosInstance(originalRequest);
              })
              .catch(err => {
                return Promise.reject(err);
              });
          }

          originalRequest._retry = true;
          this.isRefreshing = true;

          try {
            // Try to refresh token (implement based on your auth strategy)
            // For now, just clear auth and redirect to login
            this.handleAuthFailure();
            return Promise.reject(error);
          } catch (refreshError) {
            this.handleAuthFailure();
            return Promise.reject(refreshError);
          } finally {
            this.isRefreshing = false;
            this.processQueue(null);
          }
        }

        // Handle other errors
        return this.handleErrorResponse(error);
      },
    );
  }

  private processQueue(token: string | null): void {
    this.failedQueue.forEach(({ resolve, reject }) => {
      if (token) {
        resolve(token);
      } else {
        reject(new Error('Token refresh failed'));
      }
    });
    this.failedQueue = [];
  }

  private handleAuthFailure(): void {
    AuthManager.clearAuth();
    toast.error('Session expired. Please log in again.');
    // Redirect to login page
    window.location.href = '/login';
  }

  private handleErrorResponse(error: AxiosError): Promise<never> {
    const response = error.response;

    if (!response) {
      // Network error
      const networkError = new ApiClientError(
        {
          type: 'OFFLINE_ERROR',
          message: 'Network error. Please check your connection.',
        },
        0,
      );
      return Promise.reject(networkError);
    }

    const errorData = response.data as any;
    const apiError: ApiError = {
      type: errorData.type || 'INTERNAL_ERROR',
      message: errorData.error || errorData.message || 'An error occurred',
      field: errorData.field,
      details: errorData.details,
    };

    const clientError = new ApiClientError(apiError, response.status);

    // Show appropriate toast notifications
    if (clientError.status >= 500) {
      toast.error('Server error. Please try again later.');
    } else if (clientError.status === 429) {
      toast.error('Too many requests. Please slow down.');
    } else if (clientError.status === 403) {
      toast.error('Access denied.');
    } else if (clientError.status !== 401) {
      // Don't show toast for 401 errors as they're handled by auth interceptor
      toast.error(clientError.message);
    }

    return Promise.reject(clientError);
  }

  // HTTP methods
  async get<T = any>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.axiosInstance.get<ApiResponse<T>>(url, config);
    return response.data;
  }

  async post<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig,
  ): Promise<ApiResponse<T>> {
    const response = await this.axiosInstance.post<ApiResponse<T>>(url, data, config);
    return response.data;
  }

  async put<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig,
  ): Promise<ApiResponse<T>> {
    const response = await this.axiosInstance.put<ApiResponse<T>>(url, data, config);
    return response.data;
  }

  async patch<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig,
  ): Promise<ApiResponse<T>> {
    const response = await this.axiosInstance.patch<ApiResponse<T>>(url, data, config);
    return response.data;
  }

  async delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.axiosInstance.delete<ApiResponse<T>>(url, config);
    return response.data;
  }

  // Utility methods
  setAuthToken(token: string): void {
    AuthManager.setToken(token);
  }

  clearAuth(): void {
    AuthManager.clearAuth();
  }

  getDeviceId(): string {
    return AuthManager.getDeviceId();
  }

  isAuthenticated(): boolean {
    return AuthManager.getToken() !== null;
  }

  // Upload file method (for future use)
  async uploadFile<T = any>(
    url: string,
    file: File,
    onUploadProgress?: (progressEvent: any) => void,
  ): Promise<ApiResponse<T>> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await this.axiosInstance.post<ApiResponse<T>>(url, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress,
    });

    return response.data;
  }
}

// Create and export a singleton instance
export const apiClient = new ApiClient();

// Export convenience methods
export const api = {
  get: apiClient.get.bind(apiClient),
  post: apiClient.post.bind(apiClient),
  put: apiClient.put.bind(apiClient),
  patch: apiClient.patch.bind(apiClient),
  delete: apiClient.delete.bind(apiClient),
  uploadFile: apiClient.uploadFile.bind(apiClient),
  setAuthToken: apiClient.setAuthToken.bind(apiClient),
  clearAuth: apiClient.clearAuth.bind(apiClient),
  getDeviceId: apiClient.getDeviceId.bind(apiClient),
  isAuthenticated: apiClient.isAuthenticated.bind(apiClient),
};

export default api;
