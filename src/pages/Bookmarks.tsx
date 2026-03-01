import React, { useState } from 'react';
import { useNotes } from '../context/NotesContext';
import { Note } from '../data/mockNotes';
import PageTransition from '../components/PageTransition';
import NoteCard from '../components/NoteCard';
import FilePreviewModal from '../components/FilePreviewModal';
import { BookmarkX, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Bookmarks() {
  const { notes, bookmarks } = useNotes();
  const bookmarkedNotes = notes.filter(note => bookmarks.includes(note.id));
  const [previewNote, setPreviewNote] = useState<Note | null>(null);

  return (
    <PageTransition className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Saved Bookmarks</h1>
        <p className="mt-1 text-gray-600 dark:text-gray-400">Quick access to your favorite study materials.</p>
      </div>

      {bookmarkedNotes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {bookmarkedNotes.map(note => (
            <NoteCard key={note.id} note={note} onPreview={setPreviewNote} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
          <BookmarkX className="h-16 w-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-2">No bookmarks yet</h3>
          <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-sm mx-auto">
            You haven't saved any resources. Browse the collection and click the bookmark icon to save them here.
          </p>
          <Link
            to="/dashboard/browse"
            className="inline-flex items-center px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors font-medium shadow-sm"
          >
            <Search className="h-5 w-5 mr-2" /> Browse Notes
          </Link>
        </div>
      )}

      {previewNote && (
        <FilePreviewModal note={previewNote} onClose={() => setPreviewNote(null)} />
      )}
    </PageTransition>
  );
}
