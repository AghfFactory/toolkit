/**
 * Auth Service
 * 
 * API service layer for authentication operations.
 * Replace the implementation with your actual backend API endpoints.
 */

import type {
  LoginCredentials,
  SignupCredentials,
  AuthResponse,
  ResetPasswordRequest,
  ResetPasswordConfirm,
  ChangePasswordRequest,
} from '../types';

/**
 * API Base URL Configuration
 * 
 * Set this directly or use environment variables:
 * - Vite: Set VITE_API_URL in .env file
 * - CRA: Set REACT_APP_API_URL in .env file  
 * - Next.js: Set NEXT_PUBLIC_API_URL in .env file
 * 
 * Example: export const API_BASE_URL = 'https://api.example.com';
 */
let API_BASE_URL = '/api';

// Try to get from window (set by build tool or manually)
if (typeof window !== 'undefined' && (window as any).__API_BASE_URL__) {
  API_BASE_URL = (window as any).__API_BASE_URL__;
}

// Allow manual override via exported setter
export function setApiBaseUrl(url: string) {
  API_BASE_URL = url;
}

// Helper function to handle API requests
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = localStorage.getItem('auth-storage')
    ? JSON.parse(localStorage.getItem('auth-storage') || '{}')?.state?.token
    : null;

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({
        message: response.statusText || 'An error occurred',
      }));
      throw new Error(error.message || 'Request failed');
    }

    return response.json();
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Network error occurred');
  }
}

/**
 * Authentication Service
 * 
 * All authentication API calls should be implemented here.
 * Modify these functions to match your backend API structure.
 */
export const authService = {
  /**
   * Login user
   */
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    return apiRequest<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  },

  /**
   * Sign up new user
   */
  signup: async (credentials: SignupCredentials): Promise<AuthResponse> => {
    const { confirmPassword, ...payload } = credentials;
    return apiRequest<AuthResponse>('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  /**
   * Logout user
   */
  logout: async (): Promise<void> => {
    try {
      await apiRequest('/auth/logout', {
        method: 'POST',
      });
    } catch (error) {
      // Even if API call fails, we still want to clear local state
      console.error('Logout API error:', error);
    }
  },

  /**
   * Request password reset
   */
  requestPasswordReset: async (data: ResetPasswordRequest): Promise<{ message: string }> => {
    return apiRequest<{ message: string }>('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  /**
   * Confirm password reset with token
   */
  confirmPasswordReset: async (data: ResetPasswordConfirm): Promise<{ message: string }> => {
    const { confirmPassword, ...payload } = data;
    return apiRequest<{ message: string }>('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  /**
   * Change password (for authenticated users)
   */
  changePassword: async (data: ChangePasswordRequest): Promise<{ message: string }> => {
    const { confirmPassword, ...payload } = data;
    return apiRequest<{ message: string }>('/auth/change-password', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  /**
   * Refresh authentication token
   */
  refreshToken: async (refreshToken: string): Promise<AuthResponse> => {
    return apiRequest<AuthResponse>('/auth/refresh', {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
    });
  },

  /**
   * Get current user profile
   */
  getCurrentUser: async (): Promise<AuthResponse['user']> => {
    return apiRequest<AuthResponse['user']>('/auth/me', {
      method: 'GET',
    });
  },

  /**
   * Verify email with token
   */
  verifyEmail: async (token: string): Promise<{ message: string }> => {
    return apiRequest<{ message: string }>('/auth/verify-email', {
      method: 'POST',
      body: JSON.stringify({ token }),
    });
  },
};

