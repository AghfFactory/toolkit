/**
 * Profile Types
 * 
 * Core type definitions for the profile module.
 * Extend these types based on your backend API structure.
 */

export interface UserProfile {
  id: string;
  userId: string;
  email: string;
  username?: string;
  firstName?: string;
  lastName?: string;
  displayName?: string;
  bio?: string;
  avatar?: string;
  coverImage?: string;
  phone?: string;
  dateOfBirth?: string;
  location?: string;
  website?: string;
  company?: string;
  jobTitle?: string;
  
  // Social links
  socialLinks?: {
    twitter?: string;
    github?: string;
    linkedin?: string;
    facebook?: string;
    instagram?: string;
  };
  
  // Preferences
  preferences?: {
    theme?: 'light' | 'dark' | 'auto';
    language?: string;
    timezone?: string;
    emailNotifications?: boolean;
    pushNotifications?: boolean;
  };
  
  // Metadata
  createdAt: string;
  updatedAt: string;
  lastLoginAt?: string;
  emailVerified?: boolean;
  phoneVerified?: boolean;
  
  // Privacy settings
  privacy?: {
    profileVisibility?: 'public' | 'private' | 'friends';
    showEmail?: boolean;
    showPhone?: boolean;
    showLocation?: boolean;
  };
}

export interface UpdateProfilePayload {
  username?: string;
  firstName?: string;
  lastName?: string;
  displayName?: string;
  bio?: string;
  phone?: string;
  dateOfBirth?: string;
  location?: string;
  website?: string;
  company?: string;
  jobTitle?: string;
  socialLinks?: {
    twitter?: string;
    github?: string;
    linkedin?: string;
    facebook?: string;
    instagram?: string;
  };
  preferences?: {
    theme?: 'light' | 'dark' | 'auto';
    language?: string;
    timezone?: string;
    emailNotifications?: boolean;
    pushNotifications?: boolean;
  };
  privacy?: {
    profileVisibility?: 'public' | 'private' | 'friends';
    showEmail?: boolean;
    showPhone?: boolean;
    showLocation?: boolean;
  };
}

export interface ProfileState {
  profile: UserProfile | null;
  isLoading: boolean;
  error: string | null;
  isEditing: boolean;
}

export interface ProfileContextType {
  profile: UserProfile | null;
  isLoading: boolean;
  error: string | null;
  updateProfile: (payload: UpdateProfilePayload) => Promise<void>;
  uploadAvatar: (file: File) => Promise<string>;
  uploadCoverImage: (file: File) => Promise<string>;
  deleteAvatar: () => Promise<void>;
  deleteCoverImage: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

export interface AvatarUploadResult {
  url: string;
  id: string;
}

