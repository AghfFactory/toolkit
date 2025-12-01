/**
 * React Query Hooks for Authentication
 * 
 * Custom hooks that combine React Query with Zustand store
 * for seamless authentication state management.
 */

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '../store/authStore';
import { authService } from '../services/authService';
import type {
  LoginCredentials,
  SignupCredentials,
  ResetPasswordRequest,
  ResetPasswordConfirm,
  ChangePasswordRequest,
} from '../types';

/**
 * Hook to get current authentication state
 */
export function useAuth() {
  const { user, token, isAuthenticated, isLoading } = useAuthStore();

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
  };
}

/**
 * Hook for login mutation
 */
export function useLogin() {
  const queryClient = useQueryClient();
  const { setAuth, setIsLoading } = useAuthStore();

  return useMutation({
    mutationFn: (credentials: LoginCredentials) => authService.login(credentials),
    onMutate: () => setIsLoading(true),
    onSuccess: (data) => {
      setAuth(data.user, data.token, data.refreshToken);
      queryClient.setQueryData(['auth', 'user'], data.user);
      setIsLoading(false);
    },
    onError: () => {
      setIsLoading(false);
    },
  });
}

/**
 * Hook for signup mutation
 */
export function useSignup() {
  const queryClient = useQueryClient();
  const { setAuth, setIsLoading } = useAuthStore();

  return useMutation({
    mutationFn: (credentials: SignupCredentials) => authService.signup(credentials),
    onMutate: () => setIsLoading(true),
    onSuccess: (data) => {
      setAuth(data.user, data.token, data.refreshToken);
      queryClient.setQueryData(['auth', 'user'], data.user);
      setIsLoading(false);
    },
    onError: () => {
      setIsLoading(false);
    },
  });
}

/**
 * Hook for logout mutation
 */
export function useLogout() {
  const queryClient = useQueryClient();
  const { clearAuth } = useAuthStore();

  return useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      clearAuth();
      queryClient.clear();
    },
    onError: () => {
      // Clear local state even if API call fails
      clearAuth();
      queryClient.clear();
    },
  });
}

/**
 * Hook for password reset request
 */
export function useResetPassword() {
  return useMutation({
    mutationFn: (data: ResetPasswordRequest) => authService.requestPasswordReset(data),
  });
}

/**
 * Hook for confirming password reset
 */
export function useConfirmPasswordReset() {
  return useMutation({
    mutationFn: (data: ResetPasswordConfirm) => authService.confirmPasswordReset(data),
  });
}

/**
 * Hook for changing password
 */
export function useChangePassword() {
  return useMutation({
    mutationFn: (data: ChangePasswordRequest) => authService.changePassword(data),
  });
}

/**
 * Hook to fetch current user
 */
export function useCurrentUser() {
  const { token } = useAuthStore();
  const { setAuth } = useAuthStore();

  return useQuery({
    queryKey: ['auth', 'user'],
    queryFn: () => authService.getCurrentUser(),
    enabled: !!token,
    retry: false,
    onSuccess: (user) => {
      // Update store with fresh user data if needed
      const storedToken = useAuthStore.getState().token;
      if (storedToken && user) {
        useAuthStore.getState().setUser(user);
      }
    },
  });
}

/**
 * Hook to refresh authentication token
 */
export function useRefreshAuth() {
  const { refreshToken, setAuth, clearAuth } = useAuthStore();

  return useMutation({
    mutationFn: () => {
      if (!refreshToken) {
        throw new Error('No refresh token available');
      }
      return authService.refreshToken(refreshToken);
    },
    onSuccess: (data) => {
      setAuth(data.user, data.token, data.refreshToken);
    },
    onError: () => {
      // If refresh fails, clear auth state
      clearAuth();
    },
  });
}

