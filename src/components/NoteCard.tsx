import React, { useState } from 'react';
import { Note } from '../data/mockNotes';
import { useNotes } from '../context/NotesContext';
import { FileText, Video, Book, Download, Bookmark, Star, Edit2, Trash2, Loader2, Clock, Eye } from 'lucide-react';
import { getRelativeTime } from '../utils/dateUtils';
import toast from 'react-hot-toast';

interface NoteCardProps {
  note: Note;
  showActions?: boolean;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onPreview?: (note: Note) => void;
}

export default function NoteCard({ note, showActions, onEdit, onDelete, onPreview }: NoteCardProps) {
  const { isBookmarked, toggleBookmark, incrementDownload, addRecentDownload } = useNotes();
  const bookmarked = isBookmarked(note.id);
  const [isDownloading, setIsDownloading] = useState(false);

  const getIcon = () => {
    switch (note.type) {
      case 'Video': return <Video className="h-5 w-5 text-purple-500" />;
      case 'Book': return <Book className="h-5 w-5 text-green-500" />;
      case 'PYQ': return <FileText className="h-5 w-5 text-orange-500" />;
      default: return <FileText className="h-5 w-5 text-blue-500" />;
    }
  };

  const handleDownload = async () => {
    if (!note.fileUrl) {
      toast.error('No file available for this resource.');
      return;
    }

    setIsDownloading(true);
    toast('Download started...', { icon: '⏳' });

    // Simulate a brief network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // Download the actual stored file
    const a = document.createElement('a');
    a.href = note.fileUrl;
    a.download = note.fileName || `${note.title.replace(/\s+/g, '_')}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    // Update state
    incrementDownload(note.id);
    addRecentDownload(note.id);
    setIsDownloading(false);
    toast.success('Download complete!');
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm hover:shadow-md border border-gray-100 dark:border-gray-700 transition-all duration-200 flex flex-col h-full group">
      <div className="flex justify-between items-start mb-3">
        <div className="p-2 bg-gray-50 dark:bg-gray-700 rounded-lg group-hover:scale-105 transition-transform">
          {getIcon()}
        </div>
        {!showActions && (
          <button
            onClick={() => toggleBookmark(note.id)}
            className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <Bookmark className={`h-5 w-5 ${bookmarked ? 'fill-primary-500 text-primary-500' : 'text-gray-400 dark:text-gray-500'}`} />
          </button>
        )}
      </div>

      <div className="flex-grow">
        <h3 className="font-semibold text-gray-900 dark:text-white text-lg leading-tight mb-1 line-clamp-2">
          {note.title}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
          {note.subject} • Sem {note.semester}
        </p>
        <div className="flex items-center text-xs text-gray-400 dark:text-gray-500">
          <Clock className="h-3 w-3 mr-1" />
          {getRelativeTime(note.date)}
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
        <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-3">
          <span className="truncate pr-2">By {note.uploadedBy}</span>
          <div className="flex items-center flex-shrink-0">
            <Star className="h-4 w-4 text-yellow-400 fill-yellow-400 mr-1" />
            <span>{note.rating || 'New'}</span>
          </div>
        </div>

        {showActions ? (
          <div className="flex flex-col gap-2">
            {/* Preview button — always shows */}
            <button
              onClick={() => onPreview?.(note)}
              className="w-full flex items-center justify-center py-2 px-4 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 dark:bg-indigo-900/20 dark:hover:bg-indigo-900/40 dark:text-indigo-400 rounded-lg font-medium transition-colors text-sm"
            >
              <Eye className="h-4 w-4 mr-2" /> Preview
            </button>
            <div className="flex space-x-2">
              <button
                onClick={() => onEdit?.(note.id)}
                className="flex-1 flex items-center justify-center py-2 px-4 bg-gray-50 hover:bg-gray-100 text-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300 rounded-lg font-medium transition-colors text-sm"
              >
                <Edit2 className="h-4 w-4 mr-2" /> Edit
              </button>
              <button
                onClick={() => onDelete?.(note.id)}
                className="flex-1 flex items-center justify-center py-2 px-4 bg-red-50 hover:bg-red-100 text-red-600 dark:bg-red-900/20 dark:hover:bg-red-900/40 dark:text-red-400 rounded-lg font-medium transition-colors text-sm"
              >
                <Trash2 className="h-4 w-4 mr-2" /> Delete
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <button
              onClick={() => onPreview?.(note)}
              className="w-full flex items-center justify-center py-2 px-4 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 dark:bg-indigo-900/20 dark:hover:bg-indigo-900/40 dark:text-indigo-400 rounded-lg font-medium transition-colors text-sm"
            >
              <Eye className="h-4 w-4 mr-2" /> Preview
            </button>
            <button
              onClick={handleDownload}
              disabled={isDownloading}
              className="w-full flex items-center justify-center py-2 px-4 bg-primary-50 hover:bg-primary-100 text-primary-700 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-primary-400 rounded-lg font-medium transition-colors text-sm disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isDownloading ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Download className="h-4 w-4 mr-2" />
              )}
              {isDownloading ? 'Downloading...' : `Download (${note.downloads})`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
