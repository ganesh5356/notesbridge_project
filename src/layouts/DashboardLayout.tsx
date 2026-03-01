import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import {
  LayoutDashboard, Search, Upload, FolderOpen,
  Bookmark, MessageSquare, User, LogOut,
  Menu, X, Sun, Moon, BookOpen, Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import HelpChatBot from '../components/HelpChatBot';

export default function DashboardLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/dashboard/browse', icon: Search, label: 'Browse Notes' },
    ...(user?.role === 'Senior' ? [{ path: '/dashboard/upload', icon: Upload, label: 'Upload' }] : []),
    ...(user?.role === 'Senior' ? [{ path: '/dashboard/my-uploads', icon: FolderOpen, label: 'My Uploads' }] : []),
    { path: '/dashboard/bookmarks', icon: Bookmark, label: 'Bookmarks' },
    { path: '/dashboard/doubts', icon: MessageSquare, label: user?.role === 'Senior' ? 'Doubts' : 'Ask Doubts' },
    { path: '/dashboard/profile', icon: User, label: 'Profile' },
  ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800">
      <div className="h-16 flex items-center px-4 border-b border-gray-200 dark:border-gray-800 justify-between">
        <Link to="/" className="flex items-center space-x-2 overflow-hidden">
          <BookOpen className="h-8 w-8 text-primary-600 flex-shrink-0" />
          {isSidebarOpen && <span className="font-bold text-xl tracking-tight text-gray-900 dark:text-white whitespace-nowrap">NotesBridge</span>}
        </Link>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="hidden md:block p-1 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md">
          <Menu className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path || (item.path !== '/dashboard' && location.pathname.startsWith(item.path));
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center px-3 py-2.5 rounded-lg transition-colors ${isActive
                ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/50 dark:text-primary-400 font-medium'
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              title={!isSidebarOpen ? item.label : undefined}
            >
              <item.icon className={`h-5 w-5 flex-shrink-0 ${isActive ? 'text-primary-600 dark:text-primary-400' : 'text-gray-500 dark:text-gray-400'}`} />
              {isSidebarOpen && <span className="ml-3 truncate">{item.label}</span>}
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t border-gray-200 dark:border-gray-800">
        <button
          onClick={handleLogout}
          className={`flex items-center w-full px-3 py-2.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors`}
        >
          <LogOut className="h-5 w-5 flex-shrink-0" />
          {isSidebarOpen && <span className="ml-3 font-medium">Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-gray-950 relative">
      {/* Desktop Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isSidebarOpen ? 256 : 72 }}
        className="hidden md:block flex-shrink-0 z-20 shadow-sm"
      >
        <SidebarContent />
      </motion.aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50 z-30 md:hidden backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed inset-y-0 left-0 w-64 z-40 md:hidden shadow-2xl"
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 overflow-hidden w-full relative">
        {/* Top Navbar */}
        <header className="h-16 flex items-center justify-between px-4 sm:px-6 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 z-10 shadow-sm">
          <div className="flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-2 -ml-2 mr-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md"
            >
              <Menu className="h-6 w-6" />
            </button>
            <h1 className="text-xl font-semibold text-gray-800 dark:text-white capitalize hidden sm:block">
              {location.pathname.split('/').pop()?.replace('-', ' ') || 'Dashboard'}
            </h1>
          </div>

          <div className="flex items-center space-x-4">
            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-300">
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <div className="flex items-center space-x-3">
              <div className="hidden sm:block text-right">
                <p className="text-sm font-medium text-gray-900 dark:text-white">{user?.name}</p>
                <p className="text-xs text-primary-600 dark:text-primary-400 font-medium">{user?.role}</p>
              </div>
              <div className="h-9 w-9 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center text-primary-700 dark:text-primary-300 font-bold shadow-sm border border-primary-200 dark:border-primary-800">
                {user?.name.charAt(0)}
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Main Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <AnimatePresence mode="wait">
            <Outlet />
          </AnimatePresence>
        </main>

        {/* Floating Upload Button for Mobile (Seniors Only) */}
        {user?.role === 'Senior' && location.pathname !== '/dashboard/upload' && (
          <Link
            to="/dashboard/upload"
            className="md:hidden absolute bottom-6 right-6 h-14 w-14 bg-primary-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-primary-700 hover:scale-105 transition-all z-20"
          >
            <Plus className="h-6 w-6" />
          </Link>
        )}
      </div>
      <HelpChatBot />
    </div>
  );
}
