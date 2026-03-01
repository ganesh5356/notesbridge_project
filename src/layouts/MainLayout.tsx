import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import HelpChatBot from '../components/HelpChatBot';

export default function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen transition-colors duration-300 bg-white dark:bg-gray-900">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      <HelpChatBot />
    </div>
  );
}
