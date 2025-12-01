# Profile Module Structure

This document describes the structure of the reusable profile module.

## Folder Structure

```
profile/
├── components/              # React UI components
│   ├── ProfilePage.tsx     # Main profile page (view/edit toggle)
│   ├── ProfileView.tsx     # Read-only profile view
│   ├── ProfileEditForm.tsx # Comprehensive edit form with tabs
│   ├── AvatarUpload.tsx    # Avatar upload component
│   └── index.ts            # Component exports
│
├── hooks/                  # React Query hooks
│   └── useProfile.ts       # All profile-related hooks
│
├── schemas/                # Zod validation schemas
│   └── index.ts            # Form validation schemas
│
├── services/               # API service layer
│   └── profileService.ts   # REST API calls
│
├── store/                  # Zustand state management
│   └── profileStore.ts     # Profile state store
│
├── types/                  # TypeScript type definitions
│   └── index.ts            # All profile types
│
├── examples/               # Usage examples
│   └── ProfilePageExample.tsx
│
├── index.ts                # Main barrel export
├── README.md               # Main documentation
├── QUICKSTART.md           # Quick start guide
├── STRUCTURE.md            # This file
└── package.example.json    # Required dependencies
```

## Key Files

### Entry Point
- `index.ts` - Main export file, imports everything you need

### Components
All components are self-contained and reusable:
- ProfilePage combines view and edit modes
- ProfileView displays profile information
- ProfileEditForm has tabs for different sections
- AvatarUpload handles image uploads
- Fully customizable via props

### Hooks
All hooks use React Query for data fetching:
- Automatic caching
- Loading states
- Error handling
- Optimistic updates

### State Management
Zustand store handles:
- Profile state
- Editing mode
- Persistent storage (localStorage)

### Validation
Zod schemas validate:
- Profile fields
- URLs
- Dates
- Social links
- File uploads

## Usage Flow

1. **Fetch Profile**: Use `useCurrentProfile()` hook
2. **View Profile**: Use `ProfileView` component
3. **Edit Profile**: Use `ProfileEditForm` component
4. **Upload Images**: Use `AvatarUpload` component
5. **Update Profile**: Use `useUpdateProfile()` mutation

## Dependencies

See `package.example.json` for required npm packages.

## Next Steps

1. Install dependencies from `package.example.json`
2. Configure API URL (in profileService.ts)
3. Customize types in `types/index.ts` to match your backend
4. Update API endpoints in `services/profileService.ts`
5. Start using the components in your app!

