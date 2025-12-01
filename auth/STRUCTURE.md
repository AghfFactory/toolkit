# Auth Module Structure

This document describes the structure of the reusable auth module.

## Folder Structure

```
auth/
├── components/              # React UI components
│   ├── LoginForm.tsx       # Login form component
│   ├── SignupForm.tsx      # Signup form component
│   ├── ForgotPasswordForm.tsx
│   ├── ResetPasswordForm.tsx
│   ├── ChangePasswordForm.tsx
│   ├── ProtectedRoute.tsx  # Route protection wrapper
│   ├── AuthProvider.tsx    # Auth context provider
│   └── index.ts            # Component exports
│
├── hooks/                  # React Query hooks
│   └── useAuth.ts          # All auth-related hooks
│
├── schemas/                # Zod validation schemas
│   └── index.ts            # Form validation schemas
│
├── services/               # API service layer
│   └── authService.ts      # API calls implementation
│
├── store/                  # Zustand state management
│   └── authStore.ts        # Auth state store
│
├── types/                  # TypeScript type definitions
│   └── index.ts            # All auth types
│
├── utils/                  # Utility functions
│   └── index.ts            # Helper functions
│
├── examples/               # Usage examples
│   ├── AuthPageExample.tsx
│   ├── ProtectedDashboardExample.tsx
│   └── AppExample.tsx
│
├── index.ts                # Main barrel export
├── README.md               # Main documentation
├── CONFIGURATION.md        # Configuration guide
├── STRUCTURE.md            # This file
├── package.example.json    # Required dependencies
└── vite-env.d.ts          # Vite TypeScript definitions
```

## Key Files

### Entry Point
- `index.ts` - Main export file, imports everything you need

### Components
All components are self-contained and reusable:
- Forms have built-in validation
- Error handling included
- Fully customizable via props

### Hooks
All hooks use React Query for data fetching:
- Automatic caching
- Loading states
- Error handling
- Optimistic updates

### State Management
Zustand store handles:
- User state
- Authentication tokens
- Persistent storage (localStorage)

### Validation
Zod schemas validate:
- Email format
- Password strength
- Form consistency

## Usage Flow

1. **Setup**: Wrap app with `<AuthProvider>`
2. **Login/Signup**: Use form components
3. **Protected Routes**: Wrap with `<ProtectedRoute>`
4. **State Access**: Use hooks like `useAuth()`
5. **API Calls**: Customize `authService.ts` for your backend

## Dependencies

See `package.example.json` for required npm packages.

## Next Steps

1. Install dependencies from `package.example.json`
2. Configure API URL (see `CONFIGURATION.md`)
3. Customize types in `types/index.ts` to match your backend
4. Update API endpoints in `services/authService.ts`
5. Start using components in your app!

