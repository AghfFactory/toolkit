/**
 * Profile Module Barrel Export
 * 
 * Main entry point for the profile module.
 * Export everything needed to use profile in your app.
 */

// Components
export * from './components';

// Hooks
export * from './hooks/useProfile';

// Types
export * from './types';

// Schemas
export * from './schemas';

// Store
export { useProfileStore } from './store/profileStore';

// Services (optional export, usually used internally)
export { profileService, setApiBaseUrl as setProfileApiBaseUrl } from './services/profileService';

