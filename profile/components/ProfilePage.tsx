/**
 * Profile Page Component
 * 
 * Main component that combines ProfileView and ProfileEditForm
 * with toggle between view and edit modes.
 */

import { useState, useEffect } from 'react';
import { useCurrentProfile, useProfile } from '../hooks/useProfile';
import { useProfileStore } from '../store/profileStore';
import { ProfileView } from './ProfileView';
import { ProfileEditForm } from './ProfileEditForm';

interface ProfilePageProps {
  userId?: string;
  currentUserId?: string;
  className?: string;
}

export function ProfilePage({
  userId,
  currentUserId,
  className = '',
}: ProfilePageProps) {
  const [isEditing, setIsEditing] = useState(false);
  const { profile: storeProfile } = useProfile();
  const { data: profile, isLoading, refetch } = useCurrentProfile();
  const { setProfile, setIsEditing: setStoreEditing } = useProfileStore();

  // Update store when profile is loaded
  useEffect(() => {
    if (profile) {
      setProfile(profile);
    }
  }, [profile, setProfile]);

  // Sync editing state
  useEffect(() => {
    setStoreEditing(isEditing);
  }, [isEditing, setStoreEditing]);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleSave = async () => {
    setIsEditing(false);
    await refetch();
  };

  if (isLoading) {
    return (
      <div className={`flex items-center justify-center min-h-screen ${className}`}>
        <div className="text-gray-500">Loading profile...</div>
      </div>
    );
  }

  if (!profile && !storeProfile) {
    return (
      <div className={`flex items-center justify-center min-h-screen ${className}`}>
        <div className="text-center">
          <p className="text-gray-500 mb-4">Profile not found</p>
        </div>
      </div>
    );
  }

  const displayProfile = profile || storeProfile;

  if (!displayProfile) {
    return null;
  }

  return (
    <div className={`max-w-4xl mx-auto py-8 px-4 ${className}`}>
      {isEditing ? (
        <ProfileEditForm
          onSuccess={handleSave}
          onCancel={handleCancel}
        />
      ) : (
        <ProfileView
          profile={displayProfile}
          currentUserId={currentUserId}
          onEdit={displayProfile.userId === currentUserId ? handleEdit : undefined}
        />
      )}
    </div>
  );
}

