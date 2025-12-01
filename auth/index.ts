/**
 * Auth Module Barrel Export
 * 
 * Main entry point for the auth module.
 * Export everything needed to use authentication in your app.
 */

// Components
export * from './components';

// Hooks
export * from './hooks/useAuth';

// Types
export * from './types';

// Schemas
export * from './schemas';

// Store
export { useAuthStore } from './store/authStore';

// Services (optional export, usually used internally)
export { authService } from './services/authService';

// Utils
export * from './utils';

