import React from 'react';
import { Outlet } from 'react-router-dom';
import HelpChatBot from '../components/HelpChatBot';

// Bare layout for Login/Register — no Navbar, no Footer
export default function AuthLayout() {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
            <Outlet />
            <HelpChatBot />
        </div>
    );
}
