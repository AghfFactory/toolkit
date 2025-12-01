/**
 * Example: Complete Profile Page
 * 
 * This shows how to use the ProfilePage component.
 */

import { ProfilePage } from '../components/ProfilePage';
import { useCurrentProfile } from '../hooks/useProfile';
import { useAuth } from '../../auth'; // Assuming auth module is in parent directory

export function ProfilePageExample() {
  const { user } = useAuth();
  const { data: profile } = useCurrentProfile();

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500">Please log in to view your profile</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <ProfilePage currentUserId={user.id} />
    </div>
  );
}

/**
 * Example: View Another User's Profile
 */
export function UserProfilePageExample({ userId }: { userId: string }) {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <ProfilePage userId={userId} currentUserId={user?.id} />
    </div>
  );
}

/**
 * Example: Just Edit Form
 */
export function ProfileEditOnlyExample() {
  const { data: profile } = useCurrentProfile();

  if (!profile) {
    return <div>Loading...</div>;
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <ProfileEditForm
        onSuccess={() => {
          alert('Profile updated successfully!');
        }}
      />
    </div>
  );
}

