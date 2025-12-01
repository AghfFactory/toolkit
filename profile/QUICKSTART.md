# Profile Module Quick Start Guide

Get up and running with profile management in 5 minutes!

## Step 1: Install Dependencies

```bash
npm install @tanstack/react-query zustand zod react-hook-form @hookform/resolvers
```

## Step 2: Configure API URL

Edit `profile/services/profileService.ts`:

```typescript
let API_BASE_URL = 'https://your-api.com';
```

## Step 3: Use Profile Page

```tsx
import { ProfilePage } from './profile';
import { useAuth } from './auth';

function App() {
  const { user } = useAuth();

  return (
    <ProfilePage currentUserId={user?.id} />
  );
}
```

## Step 4: View Another User's Profile

```tsx
import { ProfilePage } from './profile';

function UserProfile({ userId }: { userId: string }) {
  return <ProfilePage userId={userId} />;
}
```

## Step 5: Use Profile Hooks

```tsx
import { useCurrentProfile, useUpdateProfile } from './profile';

function MyComponent() {
  const { data: profile, isLoading } = useCurrentProfile();
  const updateMutation = useUpdateProfile();

  const handleUpdate = () => {
    updateMutation.mutate({
      bio: 'New bio!',
    });
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      <p>{profile?.bio}</p>
      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}
```

## Step 6: Upload Avatar

```tsx
import { AvatarUpload } from './profile';

function AvatarSection() {
  const { profile } = useProfile();

  return (
    <AvatarUpload
      currentAvatar={profile?.avatar}
      onUploadComplete={(url) => {
        console.log('Avatar uploaded:', url);
      }}
    />
  );
}
```

## That's It! 🎉

Your profile system is ready to use. Check out the examples folder for more complete implementations.

## Need Help?

- See `README.md` for detailed documentation
- See `examples/` folder for complete examples
- Make sure your backend API matches the expected endpoints

