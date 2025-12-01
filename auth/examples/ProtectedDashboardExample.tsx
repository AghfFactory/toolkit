/**
 * Example: Protected Dashboard
 * 
 * This is an example showing how to use ProtectedRoute
 * and auth hooks in a protected page.
 */

import {
  ProtectedRoute,
  useAuth,
  useLogout,
  getUserDisplayName,
} from '../index';

export function ProtectedDashboardExample() {
  const { user } = useAuth();
  const logoutMutation = useLogout();

  const handleLogout = async () => {
    await logoutMutation.mutateAsync();
    // Redirect to login page
    window.location.href = '/login';
  };

  return (
    <ProtectedRoute
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h2>
            <p className="text-gray-600">Please log in to access this page.</p>
            <a
              href="/login"
              className="mt-4 inline-block text-blue-600 hover:text-blue-800"
            >
              Go to Login
            </a>
          </div>
        </div>
      }
    >
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <h1 className="text-xl font-semibold">Dashboard</h1>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-gray-700">
                  {getUserDisplayName(user)}
                </span>
                <button
                  onClick={handleLogout}
                  disabled={logoutMutation.isPending}
                  className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50"
                >
                  {logoutMutation.isPending ? 'Logging out...' : 'Logout'}
                </button>
              </div>
            </div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="border-4 border-dashed border-gray-200 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Welcome to your Dashboard!
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-700">User Information</h3>
                  <div className="mt-2 text-gray-600">
                    <p><strong>Email:</strong> {user?.email}</p>
                    {user?.name && <p><strong>Name:</strong> {user.name}</p>}
                    {user?.role && <p><strong>Role:</strong> {user.role}</p>}
                  </div>
                </div>
                <div>
                  <p className="text-gray-600">
                    This is a protected route that requires authentication.
                    Only logged-in users can see this content.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}

