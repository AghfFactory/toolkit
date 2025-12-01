# Configuration Guide

## API Base URL Configuration

The auth module needs to know your backend API URL. There are several ways to configure it:

### Option 1: Environment Variables (Recommended)

#### For Vite Projects:
1. Create a `.env` file in your project root:
   ```
   VITE_API_URL=https://api.yourdomain.com
   ```

2. Update `auth/services/authService.ts` to use it:
   ```typescript
   const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';
   ```

#### For Create React App:
1. Create a `.env` file:
   ```
   REACT_APP_API_URL=https://api.yourdomain.com
   ```

2. Update `auth/services/authService.ts`:
   ```typescript
   const API_BASE_URL = process.env.REACT_APP_API_URL || '/api';
   ```

#### For Next.js:
1. Create a `.env.local` file:
   ```
   NEXT_PUBLIC_API_URL=https://api.yourdomain.com
   ```

2. Update `auth/services/authService.ts`:
   ```typescript
   const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api';
   ```

### Option 2: Manual Configuration

Directly set the API URL in `auth/services/authService.ts`:

```typescript
const API_BASE_URL = 'https://api.yourdomain.com';
```

### Option 3: Runtime Configuration

Use the exported `setApiBaseUrl` function before initializing auth:

```typescript
import { setApiBaseUrl } from './auth/services/authService';

// Set before using auth
setApiBaseUrl('https://api.yourdomain.com');
```

### Option 4: Window Global (Build-time)

If using a build tool, you can inject the API URL:

```typescript
// In your index.html or entry point
window.__API_BASE_URL__ = 'https://api.yourdomain.com';
```

## TypeScript Configuration

If you're using Vite and get TypeScript errors about `import.meta.env`, add this to your `vite-env.d.ts`:

```typescript
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
```

The auth module includes a `vite-env.d.ts` file that you can copy to your project root if needed.

