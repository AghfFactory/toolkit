/**
 * Example: App Setup
 * 
 * This shows how to set up the AuthProvider in your app.
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '../components/AuthProvider';
import { AuthPageExample } from './AuthPageExample';
import { ProtectedDashboardExample } from './ProtectedDashboardExample';

export function AppExample() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<AuthPageExample />} />
          <Route path="/dashboard" element={<ProtectedDashboardExample />} />
          <Route path="/" element={<AuthPageExample />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

