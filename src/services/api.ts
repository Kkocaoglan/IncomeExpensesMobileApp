import { API_CONFIG } from '../constants';
import { ApiResponse, ApiError, AuthTokens } from '../types';
import * as SecureStore from 'expo-secure-store';

// API Client Configuration
class ApiClient {
  private baseURL: string;
  private timeout: number;
  private retryAttempts: number;
  private retryDelay: number;

  constructor() {
    this.baseURL = API_CONFIG.BASE_URL;
    this.timeout = API_CONFIG.TIMEOUT;
    this.retryAttempts = API_CONFIG.RETRY_ATTEMPTS;
    this.retryDelay = API_CONFIG.RETRY_DELAY;
  }

  // Token Management
  private async getAccessToken(): Promise<string | null> {
    try {
      return await SecureStore.getItemAsync('accessToken');
    } catch (error) {
      console.error('Error getting access token:', error);
      return null;
    }
  }

  private async getRefreshToken(): Promise<string | null> {
    try {
      return await SecureStore.getItemAsync('refreshToken');
    } catch (error) {
      console.error('Error getting refresh token:', error);
      return null;
    }
  }

  private async setTokens(tokens: AuthTokens): Promise<void> {
    try {
      await SecureStore.setItemAsync('accessToken', tokens.accessToken);
      await SecureStore.setItemAsync('refreshToken', tokens.refreshToken);
      await SecureStore.setItemAsync('tokenExpiry', tokens.expiresAt);
    } catch (error) {
      console.error('Error setting tokens:', error);
    }
  }

  private async clearTokens(): Promise<void> {
    try {
      await SecureStore.deleteItemAsync('accessToken');
      await SecureStore.deleteItemAsync('refreshToken');
      await SecureStore.deleteItemAsync('tokenExpiry');
    } catch (error) {
      console.error('Error clearing tokens:', error);
    }
  }

  // Token Refresh Logic
  private async refreshAccessToken(): Promise<boolean> {
    try {
      const refreshToken = await this.getRefreshToken();
      if (!refreshToken) {
        return false;
      }

      const response = await fetch(`${this.baseURL}/auth/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${refreshToken}`,
        },
      });

      if (response.ok) {
        const tokens: AuthTokens = await response.json();
        await this.setTokens(tokens);
        return true;
      } else {
        await this.clearTokens();
        return false;
      }
    } catch (error) {
      console.error('Error refreshing token:', error);
      return false;
    }
  }

  // Request Headers
  private async getHeaders(includeAuth: boolean = true): Promise<HeadersInit> {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    if (includeAuth) {
      const token = await this.getAccessToken();
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
    }

    return headers;
  }

  // Retry Logic
  private async retryRequest<T>(
    requestFn: () => Promise<T>,
    attempt: number = 1
  ): Promise<T> {
    try {
      return await requestFn();
    } catch (error) {
      if (attempt < this.retryAttempts) {
        await new Promise(resolve => setTimeout(resolve, this.retryDelay * attempt));
        return this.retryRequest(requestFn, attempt + 1);
      }
      throw error;
    }
  }

  // HTTP Methods
  async get<T>(endpoint: string, includeAuth: boolean = true): Promise<ApiResponse<T>> {
    return this.retryRequest(async () => {
      const headers = await this.getHeaders(includeAuth);
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: 'GET',
        headers,
        signal: AbortSignal.timeout(this.timeout),
      });

      if (response.status === 401 && includeAuth) {
        const refreshed = await this.refreshAccessToken();
        if (refreshed) {
          const newHeaders = await this.getHeaders(includeAuth);
          const retryResponse = await fetch(`${this.baseURL}${endpoint}`, {
            method: 'GET',
            headers: newHeaders,
            signal: AbortSignal.timeout(this.timeout),
          });
          return this.handleResponse<T>(retryResponse);
        }
      }

      return this.handleResponse<T>(response);
    });
  }

  async post<T>(
    endpoint: string,
    data: any,
    includeAuth: boolean = true
  ): Promise<ApiResponse<T>> {
    return this.retryRequest(async () => {
      const headers = await this.getHeaders(includeAuth);
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: 'POST',
        headers,
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(this.timeout),
      });

      if (response.status === 401 && includeAuth) {
        const refreshed = await this.refreshAccessToken();
        if (refreshed) {
          const newHeaders = await this.getHeaders(includeAuth);
          const retryResponse = await fetch(`${this.baseURL}${endpoint}`, {
            method: 'POST',
            headers: newHeaders,
            body: JSON.stringify(data),
            signal: AbortSignal.timeout(this.timeout),
          });
          return this.handleResponse<T>(retryResponse);
        }
      }

      return this.handleResponse<T>(response);
    });
  }

  async put<T>(
    endpoint: string,
    data: any,
    includeAuth: boolean = true
  ): Promise<ApiResponse<T>> {
    return this.retryRequest(async () => {
      const headers = await this.getHeaders(includeAuth);
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(this.timeout),
      });

      if (response.status === 401 && includeAuth) {
        const refreshed = await this.refreshAccessToken();
        if (refreshed) {
          const newHeaders = await this.getHeaders(includeAuth);
          const retryResponse = await fetch(`${this.baseURL}${endpoint}`, {
            method: 'PUT',
            headers: newHeaders,
            body: JSON.stringify(data),
            signal: AbortSignal.timeout(this.timeout),
          });
          return this.handleResponse<T>(retryResponse);
        }
      }

      return this.handleResponse<T>(response);
    });
  }

  async delete<T>(endpoint: string, includeAuth: boolean = true): Promise<ApiResponse<T>> {
    return this.retryRequest(async () => {
      const headers = await this.getHeaders(includeAuth);
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: 'DELETE',
        headers,
        signal: AbortSignal.timeout(this.timeout),
      });

      if (response.status === 401 && includeAuth) {
        const refreshed = await this.refreshAccessToken();
        if (refreshed) {
          const newHeaders = await this.getHeaders(includeAuth);
          const retryResponse = await fetch(`${this.baseURL}${endpoint}`, {
            method: 'DELETE',
            headers: newHeaders,
            signal: AbortSignal.timeout(this.timeout),
          });
          return this.handleResponse<T>(retryResponse);
        }
      }

      return this.handleResponse<T>(response);
    });
  }

  // File Upload
  async uploadFile<T>(
    endpoint: string,
    file: any,
    includeAuth: boolean = true
  ): Promise<ApiResponse<T>> {
    return this.retryRequest(async () => {
      const headers = await this.getHeaders(includeAuth);
      delete headers['Content-Type']; // Let browser set content type for multipart

      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: 'POST',
        headers,
        body: formData,
        signal: AbortSignal.timeout(this.timeout * 2), // Longer timeout for uploads
      });

      if (response.status === 401 && includeAuth) {
        const refreshed = await this.refreshAccessToken();
        if (refreshed) {
          const newHeaders = await this.getHeaders(includeAuth);
          delete newHeaders['Content-Type'];
          const retryResponse = await fetch(`${this.baseURL}${endpoint}`, {
            method: 'POST',
            headers: newHeaders,
            body: formData,
            signal: AbortSignal.timeout(this.timeout * 2),
          });
          return this.handleResponse<T>(retryResponse);
        }
      }

      return this.handleResponse<T>(response);
    });
  }

  // Response Handler
  private async handleResponse<T>(response: Response): Promise<ApiResponse<T>> {
    if (response.ok) {
      try {
        const data = await response.json();
        return {
          data,
          success: true,
          message: data.message,
        };
      } catch (error) {
        return {
          data: {} as T,
          success: true,
          message: 'Success',
        };
      }
    } else {
      let errorData: ApiError;
      try {
        errorData = await response.json();
      } catch {
        errorData = {
          error: 'Unknown error occurred',
          code: 'UNKNOWN_ERROR',
        };
      }

      throw new Error(errorData.error || `HTTP ${response.status}: ${response.statusText}`);
    }
  }

  // Network Status Check
  async checkNetworkStatus(): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseURL}/health`, {
        method: 'GET',
        signal: AbortSignal.timeout(5000),
      });
      return response.ok;
    } catch (error) {
      return false;
    }
  }

  // Logout
  async logout(): Promise<void> {
    try {
      await this.post('/auth/logout', {});
    } catch (error) {
      console.error('Error during logout:', error);
    } finally {
      await this.clearTokens();
    }
  }
}

// Export singleton instance
export const apiClient = new ApiClient();

// Convenience functions
export const api = {
  get: <T>(endpoint: string, includeAuth?: boolean) => apiClient.get<T>(endpoint, includeAuth),
  post: <T>(endpoint: string, data: any, includeAuth?: boolean) => apiClient.post<T>(endpoint, data, includeAuth),
  put: <T>(endpoint: string, data: any, includeAuth?: boolean) => apiClient.put<T>(endpoint, data, includeAuth),
  delete: <T>(endpoint: string, includeAuth?: boolean) => apiClient.delete<T>(endpoint, includeAuth),
  uploadFile: <T>(endpoint: string, file: any, includeAuth?: boolean) => apiClient.uploadFile<T>(endpoint, file, includeAuth),
  checkNetworkStatus: () => apiClient.checkNetworkStatus(),
  logout: () => apiClient.logout(),
};
