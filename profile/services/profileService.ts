/**
 * Profile Service
 * 
 * API service layer for profile operations.
 * Replace the implementation with your actual backend API endpoints.
 */

import type {
  UserProfile,
  UpdateProfilePayload,
  AvatarUploadResult,
} from '../types';

// Base API URL - customize this for your backend
let API_BASE_URL = '/api';

// Allow manual override
export function setApiBaseUrl(url: string) {
  API_BASE_URL = url;
}

// Helper function to handle API requests
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  // Get auth token from localStorage (same as auth module)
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
 * Profile Service
 * 
 * All profile API calls should be implemented here.
 * Modify these functions to match your backend API structure.
 */
export const profileService = {
  /**
   * Get current user's profile
   */
  getProfile: async (): Promise<UserProfile> => {
    return apiRequest<UserProfile>('/profile');
  },

  /**
   * Get profile by user ID
   */
  getProfileById: async (userId: string): Promise<UserProfile> => {
    return apiRequest<UserProfile>(`/profile/${userId}`);
  },

  /**
   * Update user profile
   */
  updateProfile: async (payload: UpdateProfilePayload): Promise<UserProfile> => {
    return apiRequest<UserProfile>('/profile', {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
  },

  /**
   * Upload avatar image
   */
  uploadAvatar: async (file: File): Promise<AvatarUploadResult> => {
    const formData = new FormData();
    formData.append('avatar', file);

    const token = localStorage.getItem('auth-storage')
      ? JSON.parse(localStorage.getItem('auth-storage') || '{}')?.state?.token
      : null;

    const headers: HeadersInit = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}/profile/avatar`, {
      method: 'POST',
      headers,
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({
        message: response.statusText || 'Upload failed',
      }));
      throw new Error(error.message || 'Avatar upload failed');
    }

    return response.json();
  },

  /**
   * Delete avatar
   */
  deleteAvatar: async (): Promise<void> => {
    return apiRequest<void>('/profile/avatar', {
      method: 'DELETE',
    });
  },

  /**
   * Upload cover image
   */
  uploadCoverImage: async (file: File): Promise<AvatarUploadResult> => {
    const formData = new FormData();
    formData.append('cover', file);

    const token = localStorage.getItem('auth-storage')
      ? JSON.parse(localStorage.getItem('auth-storage') || '{}')?.state?.token
      : null;

    const headers: HeadersInit = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}/profile/cover`, {
      method: 'POST',
      headers,
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({
        message: response.statusText || 'Upload failed',
      }));
      throw new Error(error.message || 'Cover image upload failed');
    }

    return response.json();
  },

  /**
   * Delete cover image
   */
  deleteCoverImage: async (): Promise<void> => {
    return apiRequest<void>('/profile/cover', {
      method: 'DELETE',
    });
  },

  /**
   * Verify email
   */
  verifyEmail: async (): Promise<{ message: string }> => {
    return apiRequest<{ message: string }>('/profile/verify-email', {
      method: 'POST',
    });
  },

  /**
   * Verify phone
   */
  verifyPhone: async (code: string): Promise<{ message: string }> => {
    return apiRequest<{ message: string }>('/profile/verify-phone', {
      method: 'POST',
      body: JSON.stringify({ code }),
    });
  },
};

