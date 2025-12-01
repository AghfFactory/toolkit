/**
 * Example: Complete Auth Page
 * 
 * This is an example implementation showing how to use
 * the auth components together in a single page.
 */

import { useState } from 'react';
import {
  LoginForm,
  SignupForm,
  ForgotPasswordForm,
  useAuth,
} from '../index';

export function AuthPageExample() {
  const [view, setView] = useState<'login' | 'signup' | 'forgot'>('login');
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Already Logged In</h2>
          <p className="text-gray-600">You are already authenticated.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            {view === 'login' && 'Sign in to your account'}
            {view === 'signup' && 'Create your account'}
            {view === 'forgot' && 'Reset your password'}
          </h2>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-8">
          {view === 'login' && (
            <LoginForm
              onSuccess={() => {
                console.log('Login successful!');
                // Redirect to dashboard or reload
                window.location.href = '/dashboard';
              }}
              onSwitchToSignup={() => setView('signup')}
              onForgotPassword={() => setView('forgot')}
            />
          )}
          
          {view === 'signup' && (
            <SignupForm
              onSuccess={() => {
                console.log('Signup successful!');
                // Redirect to dashboard or reload
                window.location.href = '/dashboard';
              }}
              onSwitchToLogin={() => setView('login')}
            />
          )}
          
          {view === 'forgot' && (
            <ForgotPasswordForm
              onSuccess={() => {
                console.log('Password reset email sent!');
                setView('login');
              }}
              onBackToLogin={() => setView('login')}
            />
          )}
        </div>
      </div>
    </div>
  );
}

