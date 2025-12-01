/**
 * React Query Hooks for Profile
 * 
 * Custom hooks that combine React Query with Zustand store
 * for seamless profile state management.
 */

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useProfileStore } from '../store/profileStore';
import { profileService } from '../services/profileService';
import type { UpdateProfilePayload, UserProfile } from '../types';

/**
 * Hook to get current profile state
 */
export function useProfile() {
  const { profile, isLoading, error, isEditing } = useProfileStore();

  return {
    profile,
    isLoading,
    error,
    isEditing,
  };
}

/**
 * Hook to fetch current user's profile
 */
export function useCurrentProfile(enabled = true) {
  const queryClient = useQueryClient();
  const { setProfile, setIsLoading, setError } = useProfileStore();

  return useQuery({
    queryKey: ['profile', 'current'],
    queryFn: () => profileService.getProfile(),
    enabled,
    onSuccess: (data) => {
      setProfile(data);
      setIsLoading(false);
      setError(null);
    },
    onError: (error) => {
      setError(error instanceof Error ? error.message : 'Failed to load profile');
      setIsLoading(false);
    },
    onSettled: () => {
      setIsLoading(false);
    },
  });
}

/**
 * Hook to fetch profile by user ID
 */
export function useProfileById(userId: string | null, enabled = true) {
  return useQuery({
    queryKey: ['profile', userId],
    queryFn: () => {
      if (!userId) throw new Error('User ID is required');
      return profileService.getProfileById(userId);
    },
    enabled: enabled && !!userId,
  });
}

/**
 * Hook to update profile
 */
export function useUpdateProfile() {
  const queryClient = useQueryClient();
  const { setProfile, setIsLoading, setError } = useProfileStore();

  return useMutation({
    mutationFn: (payload: UpdateProfilePayload) =>
      profileService.updateProfile(payload),
    onMutate: () => {
      setIsLoading(true);
    },
    onSuccess: (data) => {
      setProfile(data);
      queryClient.setQueryData(['profile', 'current'], data);
      queryClient.invalidateQueries({ queryKey: ['profile'] });
      setError(null);
    },
    onError: (error) => {
      setError(error instanceof Error ? error.message : 'Failed to update profile');
    },
    onSettled: () => {
      setIsLoading(false);
    },
  });
}

/**
 * Hook to upload avatar
 */
export function useUploadAvatar() {
  const queryClient = useQueryClient();
  const { setProfile } = useProfileStore();

  return useMutation({
    mutationFn: (file: File) => profileService.uploadAvatar(file),
    onSuccess: (data) => {
      // Update profile with new avatar URL
      queryClient.setQueryData<UserProfile>(['profile', 'current'], (old) => {
        if (!old) return old;
        return { ...old, avatar: data.url };
      });
      // Also update in store
      const currentProfile = useProfileStore.getState().profile;
      if (currentProfile) {
        setProfile({ ...currentProfile, avatar: data.url });
      }
      queryClient.invalidateQueries({ queryKey: ['profile'] });
    },
  });
}

/**
 * Hook to delete avatar
 */
export function useDeleteAvatar() {
  const queryClient = useQueryClient();
  const { setProfile } = useProfileStore();

  return useMutation({
    mutationFn: () => profileService.deleteAvatar(),
    onSuccess: () => {
      // Remove avatar from profile
      queryClient.setQueryData<UserProfile>(['profile', 'current'], (old) => {
        if (!old) return old;
        return { ...old, avatar: undefined };
      });
      const currentProfile = useProfileStore.getState().profile;
      if (currentProfile) {
        setProfile({ ...currentProfile, avatar: undefined });
      }
      queryClient.invalidateQueries({ queryKey: ['profile'] });
    },
  });
}

/**
 * Hook to upload cover image
 */
export function useUploadCoverImage() {
  const queryClient = useQueryClient();
  const { setProfile } = useProfileStore();

  return useMutation({
    mutationFn: (file: File) => profileService.uploadCoverImage(file),
    onSuccess: (data) => {
      // Update profile with new cover image URL
      queryClient.setQueryData<UserProfile>(['profile', 'current'], (old) => {
        if (!old) return old;
        return { ...old, coverImage: data.url };
      });
      const currentProfile = useProfileStore.getState().profile;
      if (currentProfile) {
        setProfile({ ...currentProfile, coverImage: data.url });
      }
      queryClient.invalidateQueries({ queryKey: ['profile'] });
    },
  });
}

/**
 * Hook to delete cover image
 */
export function useDeleteCoverImage() {
  const queryClient = useQueryClient();
  const { setProfile } = useProfileStore();

  return useMutation({
    mutationFn: () => profileService.deleteCoverImage(),
    onSuccess: () => {
      // Remove cover image from profile
      queryClient.setQueryData<UserProfile>(['profile', 'current'], (old) => {
        if (!old) return old;
        return { ...old, coverImage: undefined };
      });
      const currentProfile = useProfileStore.getState().profile;
      if (currentProfile) {
        setProfile({ ...currentProfile, coverImage: undefined });
      }
      queryClient.invalidateQueries({ queryKey: ['profile'] });
    },
  });
}

