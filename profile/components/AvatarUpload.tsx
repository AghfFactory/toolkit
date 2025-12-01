/**
 * Avatar Upload Component
 * 
 * Component for uploading and managing user avatar.
 */

import { useState, useRef, ChangeEvent } from 'react';
import { useUploadAvatar, useDeleteAvatar } from '../hooks/useProfile';

interface AvatarUploadProps {
  currentAvatar?: string;
  userId?: string;
  size?: 'sm' | 'md' | 'lg';
  onUploadComplete?: (url: string) => void;
  className?: string;
}

export function AvatarUpload({
  currentAvatar,
  userId,
  size = 'lg',
  onUploadComplete,
  className = '',
}: AvatarUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const uploadMutation = useUploadAvatar();
  const deleteMutation = useDeleteAvatar();

  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-32 h-32',
  };

  const handleFileSelect = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('Image must be less than 5MB');
      return;
    }

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);

    // Upload file
    try {
      const result = await uploadMutation.mutateAsync(file);
      setPreview(null);
      onUploadComplete?.(result.url);
    } catch (error) {
      console.error('Failed to upload avatar:', error);
      setPreview(null);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete your avatar?')) return;
    
    try {
      await deleteMutation.mutateAsync();
      setPreview(null);
    } catch (error) {
      console.error('Failed to delete avatar:', error);
    }
  };

  const avatarUrl = preview || currentAvatar;

  return (
    <div className={`relative inline-block ${className}`}>
      <div className={`${sizeClasses[size]} rounded-full overflow-hidden border-4 border-white shadow-lg cursor-pointer group relative`}>
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt="Avatar"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gray-300 flex items-center justify-center text-gray-600">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
        )}
        
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-opacity flex items-center justify-center">
          <span className="text-white text-sm opacity-0 group-hover:opacity-100 transition-opacity">
            Change
          </span>
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />

      <div className="mt-2 flex gap-2 justify-center">
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploadMutation.isPending}
          className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {uploadMutation.isPending ? 'Uploading...' : 'Change'}
        </button>
        {currentAvatar && (
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleteMutation.isPending}
            className="px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50"
          >
            {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
          </button>
        )}
      </div>

      {uploadMutation.isError && (
        <p className="mt-1 text-sm text-red-600 text-center">
          {uploadMutation.error instanceof Error
            ? uploadMutation.error.message
            : 'Failed to upload avatar'}
        </p>
      )}
    </div>
  );
}

