/**
 * Zustand Profile Store
 * 
 * Centralized state management for user profile.
 * Persists profile state and editing mode.
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserProfile, ProfileState } from '../types';

interface ProfileStore extends ProfileState {
  // Actions
  setProfile: (profile: UserProfile | null) => void;
  updateProfileField: (field: keyof UserProfile, value: any) => void;
  setIsLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  setIsEditing: (isEditing: boolean) => void;
  clearProfile: () => void;
}

const initialState: ProfileState = {
  profile: null,
  isLoading: false,
  error: null,
  isEditing: false,
};

export const useProfileStore = create<ProfileStore>()(
  persist(
    (set) => ({
      ...initialState,
      
      setProfile: (profile) => 
        set({ 
          profile,
          error: null,
        }),
      
      updateProfileField: (field, value) =>
        set((state) => ({
          profile: state.profile
            ? { ...state.profile, [field]: value }
            : null,
        })),
      
      setIsLoading: (isLoading) => set({ isLoading }),
      
      setError: (error) => set({ error }),
      
      setIsEditing: (isEditing) => set({ isEditing }),
      
      clearProfile: () => set({ ...initialState }),
    }),
    {
      name: 'profile-storage',
      partialize: (state) => ({
        profile: state.profile,
      }),
    }
  )
);

