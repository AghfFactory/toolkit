/**
 * Forgot Password Form Component
 * 
 * Reusable form for requesting password reset.
 */

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { resetPasswordRequestSchema, type ResetPasswordRequestFormData } from '../schemas';
import { useResetPassword } from '../hooks/useAuth';
import { useState } from 'react';

interface ForgotPasswordFormProps {
  onSuccess?: () => void;
  onBackToLogin?: () => void;
  className?: string;
}

export function ForgotPasswordForm({
  onSuccess,
  onBackToLogin,
  className = '',
}: ForgotPasswordFormProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const resetPasswordMutation = useResetPassword();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordRequestFormData>({
    resolver: zodResolver(resetPasswordRequestSchema),
  });

  const onSubmit = async (data: ResetPasswordRequestFormData) => {
    try {
      await resetPasswordMutation.mutateAsync({ email: data.email });
      setIsSubmitted(true);
      onSuccess?.();
    } catch (error) {
      console.error('Reset password error:', error);
    }
  };

  if (isSubmitted) {
    return (
      <div className={`space-y-4 ${className}`}>
        <div className="p-4 bg-green-50 border border-green-200 rounded-md">
          <p className="text-sm text-green-800">
            If an account exists with that email, you will receive password reset instructions.
          </p>
        </div>
        {onBackToLogin && (
          <button
            onClick={onBackToLogin}
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Back to Login
          </button>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={`space-y-4 ${className}`}>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <input
          id="email"
          type="email"
          {...register('email')}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="you@example.com"
          autoComplete="email"
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
        )}
      </div>

      <p className="text-sm text-gray-600">
        Enter your email address and we'll send you instructions to reset your password.
      </p>

      {resetPasswordMutation.isError && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-md">
          <p className="text-sm text-red-800">
            {resetPasswordMutation.error instanceof Error
              ? resetPasswordMutation.error.message
              : 'Failed to send reset email. Please try again.'}
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={resetPasswordMutation.isPending}
        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {resetPasswordMutation.isPending ? 'Sending...' : 'Send Reset Link'}
      </button>

      {onBackToLogin && (
        <div className="text-center">
          <button
            type="button"
            onClick={onBackToLogin}
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            Back to Login
          </button>
        </div>
      )}
    </form>
  );
}

