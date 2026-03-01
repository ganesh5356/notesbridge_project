import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { NotesProvider } from './context/NotesContext';
import { DoubtsProvider } from './context/DoubtsContext';

import MainLayout from './layouts/MainLayout';
import AuthLayout from './layouts/AuthLayout';
import DashboardLayout from './layouts/DashboardLayout';

import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import DashboardHome from './pages/DashboardHome';
import BrowseNotes from './pages/BrowseNotes';
import Upload from './pages/Upload';
import MyUploads from './pages/MyUploads';
import Bookmarks from './pages/Bookmarks';
import Doubts from './pages/Doubts';
import Profile from './pages/Profile';

// Protected Route Wrapper
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <NotesProvider>
          <DoubtsProvider>
            <Router>
              <Toaster position="top-right" toastOptions={{ className: 'dark:bg-gray-800 dark:text-white' }} />
              <Routes>
                {/* Public Routes — Landing only (with Navbar + Footer) */}
                <Route element={<MainLayout />}>
                  <Route path="/" element={<Landing />} />
                </Route>

                {/* Auth Routes — clean pages, no Navbar/Footer */}
                <Route element={<AuthLayout />}>
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                </Route>

                {/* Protected Dashboard Routes */}
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <DashboardLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<DashboardHome />} />
                  <Route path="browse" element={<BrowseNotes />} />
                  <Route path="upload" element={<Upload />} />
                  <Route path="my-uploads" element={<MyUploads />} />
                  <Route path="bookmarks" element={<Bookmarks />} />
                  <Route path="profile" element={<Profile />} />
                  <Route path="doubts" element={<Doubts />} />

                  {/* Fallback for removed requests route */}
                  <Route path="requests" element={<Navigate to="/dashboard" replace />} />
                </Route>
              </Routes>
            </Router>
          </DoubtsProvider>
        </NotesProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
