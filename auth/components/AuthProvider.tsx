/**
 * Auth Provider Component
 * 
 * Provides authentication context and initializes auth state.
 * Wrap your app with this component to enable authentication.
 */

import { ReactNode, useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useAuthStore } from '../store/authStore';
import { useCurrentUser } from '../hooks/useAuth';

interface AuthProviderProps {
  children: ReactNode;
  queryClient?: QueryClient;
}

// Create default query client if none provided
const defaultQueryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function AuthProviderInner({ children }: { children: ReactNode }) {
  const { token, setUser, clearAuth } = useAuthStore();
  
  // Only fetch user if we have a token
  const { data: user, isError } = useCurrentUser();

  // Update user when fetched
  useEffect(() => {
    if (user) {
      setUser(user);
    }
  }, [user, setUser]);

  // Clear auth if token is invalid
  useEffect(() => {
    if (token && isError) {
      clearAuth();
    }
  }, [token, isError, clearAuth]);

  return <>{children}</>;
}

export function AuthProvider({ children, queryClient = defaultQueryClient }: AuthProviderProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProviderInner>{children}</AuthProviderInner>
    </QueryClientProvider>
  );
}

