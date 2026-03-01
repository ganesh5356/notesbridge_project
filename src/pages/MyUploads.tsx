import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNotes } from '../context/NotesContext';
import { Note, Department, ResourceType } from '../data/mockNotes';
import PageTransition from '../components/PageTransition';
import NoteCard from '../components/NoteCard';
import Modal from '../components/Modal';
import FilePreviewModal from '../components/FilePreviewModal';
import { FolderOpen, Plus, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function MyUploads() {
  const { user } = useAuth();
  const { notes, deleteNote, updateNote } = useNotes();

  const myNotes = notes.filter(note =>
    note.uploadedByEmail
      ? note.uploadedByEmail === user?.email
      : note.uploadedBy === user?.name
  );

  // Modal States
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [previewNote, setPreviewNote] = useState<Note | null>(null);

  // Edit Form State
  const [editForm, setEditForm] = useState<Partial<Note>>({});

  const openDeleteModal = (id: string) => {
    const note = notes.find(n => n.id === id);
    if (note) {
      setSelectedNote(note);
      setDeleteModalOpen(true);
    }
  };

  const confirmDelete = () => {
    if (selectedNote) {
      deleteNote(selectedNote.id);
      toast.success('Resource deleted successfully');
      setDeleteModalOpen(false);
      setSelectedNote(null);
    }
  };

  const openEditModal = (id: string) => {
    const note = notes.find(n => n.id === id);
    if (note) {
      setSelectedNote(note);
      setEditForm({
        title: note.title,
        subject: note.subject,
        department: note.department,
        semester: note.semester,
        type: note.type
      });
      setEditModalOpen(true);
    }
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedNote) {
      updateNote(selectedNote.id, editForm);
      toast.success('Resource updated successfully');
      setEditModalOpen(false);
      setSelectedNote(null);
    }
  };

  return (
    <PageTransition className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">My Uploads</h1>
          <p className="mt-1 text-gray-600 dark:text-gray-400">Manage the resources you've shared.</p>
        </div>
        {user?.role === 'Senior' && (
          <Link
            to="/dashboard/upload"
            className="inline-flex items-center justify-center px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors font-medium shadow-sm"
          >
            <Plus className="h-5 w-5 mr-2" /> Upload New
          </Link>
        )}
      </div>

      {myNotes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {myNotes.map(note => (
            <NoteCard
              key={note.id}
              note={note}
              showActions
              onEdit={openEditModal}
              onDelete={openDeleteModal}
              onPreview={setPreviewNote}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
          <FolderOpen className="h-16 w-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-2">No uploads yet</h3>
          <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-sm mx-auto">
            {user?.role === 'Senior'
              ? "You haven't uploaded any resources. Start sharing your knowledge with juniors!"
              : "Only Seniors can upload resources. If you're a senior, please update your profile."}
          </p>
          {user?.role === 'Senior' && (
            <Link
              to="/dashboard/upload"
              className="inline-flex items-center px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors font-medium shadow-sm"
            >
              <Plus className="h-5 w-5 mr-2" /> Upload First Resource
            </Link>
          )}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <Modal isOpen={deleteModalOpen} onClose={() => setDeleteModalOpen(false)} title="Delete Resource">
        <div className="flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mb-4">
            <AlertTriangle className="h-6 w-6 text-red-600 dark:text-red-500" />
          </div>
          <p className="text-gray-900 dark:text-white font-medium mb-1">Are you sure you want to delete this resource?</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
            "{selectedNote?.title}" will be permanently removed. This action cannot be undone.
          </p>
          <div className="flex space-x-3 w-full">
            <button
              onClick={() => setDeleteModalOpen(false)}
              className="flex-1 py-2.5 px-4 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={confirmDelete}
              className="flex-1 py-2.5 px-4 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors"
            >
              Delete
            </button>
          </div>
        </div>
      </Modal>

      {/* Edit Modal */}
      <Modal isOpen={editModalOpen} onClose={() => setEditModalOpen(false)} title="Edit Resource">
        <form onSubmit={handleEditSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Title</label>
            <input
              required
              type="text"
              value={editForm.title || ''}
              onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
              className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Subject</label>
            <input
              required
              type="text"
              value={editForm.subject || ''}
              onChange={(e) => setEditForm({ ...editForm, subject: e.target.value })}
              className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Department</label>
              <select
                value={editForm.department || 'CSE'}
                onChange={(e) => setEditForm({ ...editForm, department: e.target.value as Department })}
                className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
              >
                <option value="CSE">CSE</option>
                <option value="ECE">ECE</option>
                <option value="MECH">MECH</option>
                <option value="CIVIL">CIVIL</option>
                <option value="All">All</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Semester</label>
              <select
                value={editForm.semester || 1}
                onChange={(e) => setEditForm({ ...editForm, semester: parseInt(e.target.value) })}
                className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => (
                  <option key={sem} value={sem}>Semester {sem}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Type</label>
            <select
              value={editForm.type || 'Notes'}
              onChange={(e) => setEditForm({ ...editForm, type: e.target.value as ResourceType })}
              className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
            >
              <option value="Notes">Notes</option>
              <option value="PYQ">PYQs</option>
              <option value="Video">Video</option>
              <option value="Book">Book</option>
            </select>
          </div>
          <div className="pt-4 flex space-x-3">
            <button
              type="button"
              onClick={() => setEditModalOpen(false)}
              className="flex-1 py-2 px-4 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2 px-4 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors"
            >
              Save Changes
            </button>
          </div>
        </form>
      </Modal>

      {/* File Preview Modal */}
      {previewNote && (
        <FilePreviewModal note={previewNote} onClose={() => setPreviewNote(null)} />
      )}
    </PageTransition>
  );
}
