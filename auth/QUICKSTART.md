# Quick Start Guide

Get up and running with the auth module in 5 minutes!

## Step 1: Install Dependencies

```bash
npm install @tanstack/react-query zustand zod react-hook-form @hookform/resolvers
# or
yarn add @tanstack/react-query zustand zod react-hook-form @hookform/resolvers
```

## Step 2: Configure API URL

Edit `auth/services/authService.ts` and set your API base URL:

```typescript
let API_BASE_URL = 'https://your-api.com'; // Change this
```

Or use environment variables (see CONFIGURATION.md).

## Step 3: Wrap Your App

In your main App component or `main.tsx`:

```tsx
import { AuthProvider } from './auth';

function App() {
  return (
    <AuthProvider>
      {/* Your app components */}
    </AuthProvider>
  );
}
```

## Step 4: Create Login Page

```tsx
import { LoginForm } from './auth';

function LoginPage() {
  return (
    <div className="max-w-md mx-auto mt-8">
      <LoginForm
        onSuccess={() => window.location.href = '/dashboard'}
      />
    </div>
  );
}
```

## Step 5: Protect Routes

```tsx
import { ProtectedRoute } from './auth';

function Dashboard() {
  return (
    <ProtectedRoute>
      <div>Protected Content</div>
    </ProtectedRoute>
  );
}
```

## Step 6: Use Auth State

```tsx
import { useAuth, useLogout } from './auth';

function UserMenu() {
  const { user } = useAuth();
  const logout = useLogout();
  
  return (
    <div>
      <p>Welcome, {user?.email}!</p>
      <button onClick={() => logout.mutate()}>Logout</button>
    </div>
  );
}
```

## That's It! 🎉

Your auth system is ready to use. Check out the examples folder for more complete implementations.

## Need Help?

- See `README.md` for detailed documentation
- See `examples/` folder for complete examples
- See `CONFIGURATION.md` for configuration options

