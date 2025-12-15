import React from 'react';
import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Auditors from './pages/Auditors';
import Branches from './pages/Branches';
import Dashboard from './pages/Dashboard';
import FraudCases from './pages/FraudCases';
import Login from './pages/Login';
import ManagerDashboard from './pages/ManagerDashboard';
import WorkPapers from './pages/WorkPapers';

// Protected Route Component
function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center animate-pulse">
            <span className="text-white font-bold text-lg">IA</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
            <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

// Placeholder Pages
function PlaceholderPage({ title, description }: { title: string; description: string }) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">{description}</p>
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-12 border border-gray-100 dark:border-gray-700 text-center">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl">🚧</span>
        </div>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Halaman dalam pengembangan</h2>
        <p className="text-gray-500 max-w-md mx-auto">
          Fitur ini sedang dalam tahap pengembangan dan akan segera tersedia.
        </p>
      </div>
    </div>
  );
}

// QA Management Page
function QAManagement() {
  return <PlaceholderPage title="QA Management" description="Manajemen Quality Assurance audit" />;
}

// Assignment Letter Page
function AssignmentLetter() {
  return <PlaceholderPage title="Surat Tugas" description="Kelola surat tugas audit" />;
}

// Regulations Page
function Regulations() {
  return <PlaceholderPage title="Peraturan Perusahaan" description="Daftar peraturan dan kebijakan perusahaan" />;
}

// Branch Map Page
function BranchMap() {
  return <PlaceholderPage title="Peta Cabang" description="Lokasi seluruh cabang di Indonesia" />;
}

// Notifications Page
function NotificationsPage() {
  return <PlaceholderPage title="Notifikasi" description="Pengaturan notifikasi sistem" />;
}

// User Management Page
function UserManagement() {
  return <PlaceholderPage title="Kelola User" description="Manajemen user dan hak akses" />;
}

// Settings Page
function SettingsPage() {
  return <PlaceholderPage title="Pengaturan" description="Pengaturan aplikasi dan preferensi" />;
}

// Update Audits Page
function UpdateAudits() {
  return <PlaceholderPage title="Update Audit" description="Update status dan progress audit" />;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />

          {/* Protected Routes */}
          <Route
            path="/"
            element={
              <PrivateRoute>
                <Layout />
              </PrivateRoute>
            }
          >
            <Route index element={<Navigate to="/dashboard" replace />} />
            
            {/* Dashboard */}
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="manager-dashboard" element={<ManagerDashboard />} />
            
            {/* Audit Tools */}
            <Route path="update-audits" element={<UpdateAudits />} />
            <Route path="qa-management" element={<QAManagement />} />
            <Route path="work-papers" element={<WorkPapers />} />
            <Route path="assignment-letter" element={<AssignmentLetter />} />
            <Route path="fraud-cases" element={<FraudCases />} />
            
            {/* Management */}
            <Route path="branches" element={<Branches />} />
            <Route path="auditors" element={<Auditors />} />
            
            {/* Resources */}
            <Route path="regulations" element={<Regulations />} />
            <Route path="branch-map" element={<BranchMap />} />
            
            {/* Settings */}
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="user-management" element={<UserManagement />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>

          {/* Catch all - redirect to dashboard */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
