# Reusable Profile Module

A modular and reusable user profile management feature built with React, TypeScript, Zod, React Query, and Zustand.

## Features

- ✅ View user profile
- ✅ Edit profile with comprehensive form
- ✅ Avatar upload and management
- ✅ Cover image upload
- ✅ Social links management
- ✅ Preferences and privacy settings
- ✅ Form validation with Zod
- ✅ State management with Zustand
- ✅ API integration with React Query
- ✅ TypeScript support
- ✅ Tailwind CSS styling
- ✅ Fully reusable and modular

## Installation

This module requires the following dependencies:

```bash
npm install @tanstack/react-query zustand zod react-hook-form @hookform/resolvers
```

Or with yarn:

```bash
yarn add @tanstack/react-query zustand zod react-hook-form @hookform/resolvers
```

## Quick Start

### 1. Use the Profile Page Component

```tsx
import { ProfilePage } from './profile';
import { useAuth } from './auth';

function MyProfile() {
  const { user } = useAuth();
  
  return (
    <ProfilePage currentUserId={user?.id} />
  );
}
```

### 2. View Another User's Profile

```tsx
import { ProfilePage } from './profile';

function UserProfile({ userId }: { userId: string }) {
  return <ProfilePage userId={userId} />;
}
```

### 3. Use Individual Components

```tsx
import { ProfileView, ProfileEditForm, AvatarUpload } from './profile';
import { useCurrentProfile } from './profile';

function CustomProfilePage() {
  const { data: profile } = useCurrentProfile();
  const [isEditing, setIsEditing] = useState(false);

  if (!profile) return <div>Loading...</div>;

  return (
    <div>
      {isEditing ? (
        <ProfileEditForm
          onSuccess={() => setIsEditing(false)}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <ProfileView
          profile={profile}
          onEdit={() => setIsEditing(true)}
        />
      )}
    </div>
  );
}
```

### 4. Use Profile Hooks

```tsx
import { useCurrentProfile, useUpdateProfile } from './profile';

function ProfileSettings() {
  const { data: profile } = useCurrentProfile();
  const updateProfile = useUpdateProfile();

  const handleUpdate = async () => {
    await updateProfile.mutateAsync({
      bio: 'New bio text',
    });
  };

  return (
    <div>
      <p>Current bio: {profile?.bio}</p>
      <button onClick={handleUpdate}>Update Bio</button>
    </div>
  );
}
```

## API Configuration

Update the API base URL in `profile/services/profileService.ts`:

```typescript
let API_BASE_URL = 'https://your-api.com';
```

Or use the exported setter:

```tsx
import { setProfileApiBaseUrl } from './profile';

setProfileApiBaseUrl('https://your-api.com');
```

## Expected API Endpoints

Your backend should implement these endpoints:

- `GET /profile` - Get current user's profile
- `GET /profile/:userId` - Get profile by user ID
- `PATCH /profile` - Update profile
- `POST /profile/avatar` - Upload avatar
- `DELETE /profile/avatar` - Delete avatar
- `POST /profile/cover` - Upload cover image
- `DELETE /profile/cover` - Delete cover image
- `POST /profile/verify-email` - Verify email
- `POST /profile/verify-phone` - Verify phone

### API Response Format

Profile endpoints should return:

```typescript
{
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
  // ... other fields
}
```

## Available Components

- `ProfilePage` - Complete profile page with view/edit toggle
- `ProfileView` - Read-only profile view
- `ProfileEditForm` - Comprehensive edit form with tabs
- `AvatarUpload` - Avatar upload component

## Available Hooks

- `useProfile()` - Get current profile state from store
- `useCurrentProfile()` - Fetch current user's profile
- `useProfileById(userId)` - Fetch profile by user ID
- `useUpdateProfile()` - Update profile mutation
- `useUploadAvatar()` - Upload avatar mutation
- `useDeleteAvatar()` - Delete avatar mutation
- `useUploadCoverImage()` - Upload cover image mutation
- `useDeleteCoverImage()` - Delete cover image mutation

## State Management

Access the profile store directly:

```tsx
import { useProfileStore } from './profile';

const { profile, isLoading, error, isEditing } = useProfileStore();
```

## Customization

### Customize Profile Fields

Update the types in `profile/types/index.ts` to match your backend:

```typescript
export interface UserProfile {
  // Add your custom fields
  customField?: string;
}
```

### Customize Validation Rules

Edit `profile/schemas/index.ts` to adjust validation rules:

```typescript
export const bioSchema = z
  .string()
  .max(1000, 'Bio must be less than 1000 characters') // Changed from 500
  .trim()
  .optional();
```

### Customize Styling

All components use Tailwind CSS. You can:
1. Override with custom classes via props
2. Modify the components directly
3. Use Tailwind's configuration to customize the design system

## Examples

See the `examples/` folder for complete implementations:
- `ProfilePageExample.tsx` - Complete profile page usage

## Migration Guide

To use this profile module in a different project:

1. Copy the entire `profile` folder to your new project
2. Install required dependencies
3. Configure API endpoints in `profile/services/profileService.ts`
4. Customize types in `profile/types/index.ts` to match your backend
5. Start using the components and hooks!

## License

This module is provided as-is for reuse in your projects.

