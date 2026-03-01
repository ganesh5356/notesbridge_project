import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNotes } from '../context/NotesContext';
import { motion } from 'framer-motion';
import { BookOpen, Download, Bookmark as BookmarkIcon, TrendingUp, History, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import NoteCard from '../components/NoteCard';

export default function DashboardHome() {
  const { user } = useAuth();
  const { notes, bookmarks, recentDownloads } = useNotes();

  const totalDownloads = notes.reduce((acc, note) => acc + note.downloads, 0);

  const stats = [
    { title: 'Total Notes', value: notes.length, icon: BookOpen, color: 'text-blue-600 bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400' },
    { title: 'Platform Downloads', value: totalDownloads, icon: Download, color: 'text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400' },
    { title: 'My Bookmarks', value: bookmarks.length, icon: BookmarkIcon, color: 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30 dark:text-yellow-400' },
  ];

  const trendingNotes = [...notes].sort((a, b) => b.downloads - a.downloads).slice(0, 3);

  // Map recent download IDs to actual note objects
  const recentlyDownloadedNotes = recentDownloads
    .map(id => notes.find(n => n.id === id))
    .filter((n): n is NonNullable<typeof n> => n !== undefined)
    .slice(0, 3);

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
          Welcome back, {user?.name.split(' ')[0]}! 👋
        </h1>
        <p className="mt-1 text-gray-600 dark:text-gray-400">
          Here's what's happening with your academic resources today.
        </p>
      </div>

      {/* Ask Doubts CTA — Juniors only */}
      {user?.role === 'Junior' && (
        <Link
          to="/dashboard/doubts"
          className="flex items-center justify-between p-5 bg-gradient-to-r from-primary-600 to-indigo-600 rounded-2xl shadow-md hover:shadow-lg transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/20 rounded-xl">
              <MessageCircle className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="font-semibold text-white text-lg">Have a doubt? Ask Seniors!</p>
              <p className="text-primary-100 text-sm">Post your question — seniors will answer in the chat.</p>
            </div>
          </div>
          <span className="text-white text-2xl group-hover:translate-x-1 transition-transform">→</span>
        </Link>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 flex items-center"
          >
            <div className={`p-3 rounded-lg ${stat.color} mr-4`}>
              <stat.icon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Notes */}
        <div className="lg:col-span-2 space-y-8">
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center">
                <TrendingUp className="mr-2 h-5 w-5 text-primary-500" /> Trending Notes
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {trendingNotes.map(note => (
                <NoteCard key={note.id} note={note} />
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center">
                <History className="mr-2 h-5 w-5 text-blue-500" /> Recently Downloaded
              </h2>
            </div>
            {recentlyDownloadedNotes.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {recentlyDownloadedNotes.map(note => (
                  <NoteCard key={`recent-${note.id}`} note={note} />
                ))}
              </div>
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-xl p-8 text-center border border-gray-100 dark:border-gray-700">
                <p className="text-gray-500 dark:text-gray-400">You haven't downloaded any notes recently.</p>
              </div>
            )}
          </section>
        </div>

        {/* Right Column: Analytics Chart UI */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 h-full">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Activity Overview</h2>

            {/* Static Bar Chart */}
            <div className="relative h-64 flex items-end justify-between space-x-2 pb-6 border-b border-gray-200 dark:border-gray-700">
              {/* Y-axis labels */}
              <div className="absolute left-0 top-0 bottom-6 flex flex-col justify-between text-xs text-gray-400">
                <span>100</span>
                <span>75</span>
                <span>50</span>
                <span>25</span>
                <span>0</span>
              </div>

              {/* Bars */}
              <div className="w-full flex justify-around items-end h-full pl-8">
                {[40, 70, 45, 90, 65, 85, 55].map((height, i) => (
                  <div key={i} className="flex flex-col items-center group w-full">
                    <div
                      className="w-full max-w-[2rem] bg-primary-100 dark:bg-primary-900/30 rounded-t-md relative group-hover:bg-primary-200 dark:group-hover:bg-primary-800 transition-colors"
                      style={{ height: `${height}%` }}
                    >
                      <div
                        className="absolute bottom-0 w-full bg-primary-500 rounded-t-md transition-all duration-500"
                        style={{ height: `${height * 0.7}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* X-axis labels */}
            <div className="flex justify-around pl-8 mt-2 text-xs text-gray-500 dark:text-gray-400">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center text-gray-600 dark:text-gray-400">
                  <span className="w-3 h-3 rounded-full bg-primary-500 mr-2"></span>
                  Downloads
                </span>
                <span className="font-medium text-gray-900 dark:text-white">+12%</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center text-gray-600 dark:text-gray-400">
                  <span className="w-3 h-3 rounded-full bg-primary-200 dark:bg-primary-800 mr-2"></span>
                  Views
                </span>
                <span className="font-medium text-gray-900 dark:text-white">+5%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
