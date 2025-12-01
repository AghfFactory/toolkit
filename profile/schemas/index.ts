/**
 * Zod Validation Schemas
 * 
 * Reusable validation schemas for profile forms.
 */

import { z } from 'zod';

// Username validation
export const usernameSchema = z
  .string()
  .min(3, 'Username must be at least 3 characters')
  .max(30, 'Username must be less than 30 characters')
  .regex(/^[a-zA-Z0-9_-]+$/, 'Username can only contain letters, numbers, underscores, and hyphens')
  .optional();

// Name validation
export const nameSchema = z
  .string()
  .min(1, 'Name is required')
  .min(2, 'Name must be at least 2 characters')
  .max(50, 'Name must be less than 50 characters')
  .trim()
  .optional();

// Display name validation
export const displayNameSchema = z
  .string()
  .min(1, 'Display name is required')
  .min(2, 'Display name must be at least 2 characters')
  .max(100, 'Display name must be less than 100 characters')
  .trim()
  .optional();

// Bio validation
export const bioSchema = z
  .string()
  .max(500, 'Bio must be less than 500 characters')
  .trim()
  .optional();

// Phone validation
const phoneRegex = /^\+?[\d\s()-]+$/;
export const phoneSchema = z
  .string()
  .regex(phoneRegex, 'Invalid phone number format')
  .optional()
  .or(z.literal(''));

// URL validation
export const urlSchema = z
  .string()
  .url('Invalid URL format')
  .optional()
  .or(z.literal(''));

// Date of birth validation (must be at least 13 years old)
export const dateOfBirthSchema = z
  .string()
  .refine(
    (date) => {
      if (!date) return true;
      const birthDate = new Date(date);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      const actualAge = monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())
        ? age - 1
        : age;
      return actualAge >= 13;
    },
    { message: 'You must be at least 13 years old' }
  )
  .optional();

// Social links validation
export const socialLinksSchema = z
  .object({
    twitter: z.string().url().optional().or(z.literal('')),
    github: z.string().url().optional().or(z.literal('')),
    linkedin: z.string().url().optional().or(z.literal('')),
    facebook: z.string().url().optional().or(z.literal('')),
    instagram: z.string().url().optional().or(z.literal('')),
  })
  .optional();

// Preferences validation
export const preferencesSchema = z
  .object({
    theme: z.enum(['light', 'dark', 'auto']).optional(),
    language: z.string().min(2).max(10).optional(),
    timezone: z.string().optional(),
    emailNotifications: z.boolean().optional(),
    pushNotifications: z.boolean().optional(),
  })
  .optional();

// Privacy settings validation
export const privacySchema = z
  .object({
    profileVisibility: z.enum(['public', 'private', 'friends']).optional(),
    showEmail: z.boolean().optional(),
    showPhone: z.boolean().optional(),
    showLocation: z.boolean().optional(),
  })
  .optional();

// Update profile schema
export const updateProfileSchema = z.object({
  username: usernameSchema,
  firstName: nameSchema,
  lastName: nameSchema,
  displayName: displayNameSchema,
  bio: bioSchema,
  phone: phoneSchema,
  dateOfBirth: dateOfBirthSchema,
  location: z.string().max(100).optional(),
  website: urlSchema,
  company: z.string().max(100).optional(),
  jobTitle: z.string().max(100).optional(),
  socialLinks: socialLinksSchema,
  preferences: preferencesSchema,
  privacy: privacySchema,
});

// Avatar upload schema
export const avatarUploadSchema = z.object({
  file: z.instanceof(File).refine(
    (file) => file.size <= 5 * 1024 * 1024, // 5MB
    { message: 'Avatar must be less than 5MB' }
  ).refine(
    (file) => file.type.startsWith('image/'),
    { message: 'Avatar must be an image file' }
  ),
});

// Cover image upload schema
export const coverImageUploadSchema = z.object({
  file: z.instanceof(File).refine(
    (file) => file.size <= 10 * 1024 * 1024, // 10MB
    { message: 'Cover image must be less than 10MB' }
  ).refine(
    (file) => file.type.startsWith('image/'),
    { message: 'Cover image must be an image file' }
  ),
});

// Type exports from schemas
export type UpdateProfileFormData = z.infer<typeof updateProfileSchema>;
export type SocialLinksFormData = z.infer<typeof socialLinksSchema>;
export type PreferencesFormData = z.infer<typeof preferencesSchema>;
export type PrivacyFormData = z.infer<typeof privacySchema>;

