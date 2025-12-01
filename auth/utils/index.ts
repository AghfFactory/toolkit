/**
 * Auth Utilities
 * 
 * Helper functions for authentication operations.
 */

import type { User } from '../types';

/**
 * Check if user has a specific role
 */
export function hasRole(user: User | null, role: string): boolean {
  return user?.role === role || false;
}

/**
 * Check if user has any of the specified roles
 */
export function hasAnyRole(user: User | null, roles: string[]): boolean {
  if (!user?.role) return false;
  return roles.includes(user.role);
}

/**
 * Format user display name
 */
export function getUserDisplayName(user: User | null): string {
  if (!user) return 'Guest';
  return user.name || user.email || 'User';
}

/**
 * Get user initials for avatar
 */
export function getUserInitials(user: User | null): string {
  if (!user) return '?';
  
  if (user.name) {
    const names = user.name.trim().split(' ');
    if (names.length >= 2) {
      return (names[0][0] + names[names.length - 1][0]).toUpperCase();
    }
    return user.name[0].toUpperCase();
  }
  
  if (user.email) {
    return user.email[0].toUpperCase();
  }
  
  return '?';
}

/**
 * Check if token is expired (basic check)
 * Note: This is a simple check. For production, use proper JWT decoding.
 */
export function isTokenExpired(token: string | null): boolean {
  if (!token) return true;
  
  try {
    // Basic check - decode JWT payload
    const payload = JSON.parse(atob(token.split('.')[1]));
    const exp = payload.exp;
    
    if (!exp) return false; // No expiration set
    
    // Check if token is expired (with 5 minute buffer)
    return Date.now() >= (exp * 1000 - 5 * 60 * 1000);
  } catch {
    return false; // If we can't decode, assume it's valid
  }
}

/**
 * Extract token from authorization header
 */
export function extractTokenFromHeader(authHeader: string | null): string | null {
  if (!authHeader) return null;
  
  const parts = authHeader.split(' ');
  if (parts.length === 2 && parts[0].toLowerCase() === 'bearer') {
    return parts[1];
  }
  
  return null;
}

