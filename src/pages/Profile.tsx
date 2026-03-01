import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNotes } from '../context/NotesContext';
import PageTransition from '../components/PageTransition';
import { User, Mail, GraduationCap, UploadCloud, DownloadCloud, Edit3, Check, X } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const { notes } = useNotes();

  const myNotes = notes.filter(n =>
    n.uploadedByEmail ? n.uploadedByEmail === user?.email : n.uploadedBy === user?.name
  );
  const totalDownloads = myNotes.reduce((acc, note) => acc + note.downloads, 0);

  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');
  const [editRole, setEditRole] = useState<'Junior' | 'Senior'>(user?.role || 'Junior');

  const handleSave = () => {
    const trimmed = editName.trim();
    if (!trimmed) {
      toast.error('Name cannot be empty.');
      return;
    }
    updateUser({ name: trimmed, role: editRole });
    setIsEditing(false);
    toast.success('Profile updated successfully!');
  };

  const handleCancel = () => {
    setEditName(user?.name || '');
    setEditRole(user?.role || 'Junior');
    setIsEditing(false);
  };

  return (
    <PageTransition className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">My Profile</h1>
        <p className="mt-1 text-gray-600 dark:text-gray-400">Manage your personal information and view stats.</p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
        {/* Cover Photo */}
        <div className="h-32 bg-gradient-to-r from-primary-500 to-primary-700" />

        <div className="px-6 sm:px-10 pb-10 relative">
          {/* Avatar */}
          <div className="absolute -top-16 left-6 sm:left-10 h-32 w-32 rounded-full border-4 border-white dark:border-gray-800 bg-primary-100 dark:bg-primary-900 flex items-center justify-center text-4xl font-bold text-primary-700 dark:text-primary-300 shadow-md">
            {user?.name.charAt(0).toUpperCase()}
          </div>

          {/* Edit / Save / Cancel Buttons */}
          <div className="flex justify-end pt-4 gap-2">
            {isEditing ? (
              <>
                <button
                  onClick={handleCancel}
                  className="flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <X className="h-4 w-4 mr-1" /> Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="flex items-center px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg text-sm font-medium transition-colors shadow-sm"
                >
                  <Check className="h-4 w-4 mr-1" /> Save Changes
                </button>
              </>
            ) : (
              <button
                onClick={() => { setEditName(user?.name || ''); setEditRole(user?.role || 'Junior'); setIsEditing(true); }}
                className="flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <Edit3 className="h-4 w-4 mr-2" /> Edit Profile
              </button>
            )}
          </div>

          {/* Profile Info */}
          <div className="mt-8 sm:mt-4 space-y-5">
            {isEditing ? (
              <div className="space-y-4 max-w-md">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    <User className="inline h-4 w-4 mr-1" /> Full Name
                  </label>
                  <input
                    type="text"
                    value={editName}
                    onChange={e => setEditName(e.target.value)}
                    className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    <GraduationCap className="inline h-4 w-4 mr-1" /> Role
                  </label>
                  <select
                    value={editRole}
                    onChange={e => setEditRole(e.target.value as 'Junior' | 'Senior')}
                    className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="Junior">Junior</option>
                    <option value="Senior">Senior</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    <Mail className="inline h-4 w-4 mr-1" /> Email
                  </label>
                  <input
                    type="text"
                    value={user?.email}
                    disabled
                    className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-400 cursor-not-allowed"
                  />
                  <p className="text-xs text-gray-400 mt-1">Email cannot be changed.</p>
                </div>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{user?.name}</h2>
                <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-6 text-gray-600 dark:text-gray-400">
                  <span className="flex items-center"><Mail className="h-4 w-4 mr-2" /> {user?.email}</span>
                  <span className="flex items-center"><GraduationCap className="h-4 w-4 mr-2" /> {user?.role} Student</span>
                </div>
              </>
            )}
          </div>

          {/* Stats */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-gray-50 dark:bg-gray-900/50 rounded-xl p-6 border border-gray-100 dark:border-gray-700 flex items-center">
              <div className="p-4 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400 mr-4">
                <UploadCloud className="h-8 w-8" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Uploads</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{myNotes.length}</p>
              </div>
            </div>
            <div className="bg-gray-50 dark:bg-gray-900/50 rounded-xl p-6 border border-gray-100 dark:border-gray-700 flex items-center">
              <div className="p-4 bg-green-100 dark:bg-green-900/30 rounded-lg text-green-600 dark:text-green-400 mr-4">
                <DownloadCloud className="h-8 w-8" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Downloads</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalDownloads}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
