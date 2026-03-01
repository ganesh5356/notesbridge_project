import React, { createContext, useContext, useState, useEffect } from 'react';
import { Note, mockNotes } from '../data/mockNotes';
import { useAuth } from './AuthContext';

interface NotesContextType {
  notes: Note[];
  bookmarks: string[];
  recentDownloads: string[];
  toggleBookmark: (noteId: string) => void;
  isBookmarked: (noteId: string) => boolean;
  addNote: (note: Omit<Note, 'id' | 'downloads' | 'rating' | 'date'>) => void;
  updateNote: (noteId: string, updatedData: Partial<Note>) => void;
  deleteNote: (noteId: string) => void;
  incrementDownload: (noteId: string) => void;
  addRecentDownload: (noteId: string) => void;
}

const NotesContext = createContext<NotesContextType | undefined>(undefined);

export const NotesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();

  // Derive per-user localStorage keys — updates whenever user changes
  const bookmarkKey = `notesbridge_bookmarks_${user?.email ?? 'guest'}`;
  const downloadsKey = `notesbridge_recent_downloads_${user?.email ?? 'guest'}`;

  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem('notesbridge_notes');
    if (saved) {
      const parsed: Note[] = JSON.parse(saved);
      return parsed.filter(n => !!n.uploadedByEmail);
    }
    return mockNotes;
  });

  // Load bookmarks from the per-user key on mount AND whenever the user switches
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    const saved = localStorage.getItem(`notesbridge_bookmarks_${user?.email ?? 'guest'}`);
    return saved ? JSON.parse(saved) : [];
  });

  const [recentDownloads, setRecentDownloads] = useState<string[]>(() => {
    const saved = localStorage.getItem(`notesbridge_recent_downloads_${user?.email ?? 'guest'}`);
    return saved ? JSON.parse(saved) : [];
  });

  // When the logged-in user changes, reload their own bookmarks & downloads
  useEffect(() => {
    const savedBookmarks = localStorage.getItem(bookmarkKey);
    setBookmarks(savedBookmarks ? JSON.parse(savedBookmarks) : []);

    const savedDownloads = localStorage.getItem(downloadsKey);
    setRecentDownloads(savedDownloads ? JSON.parse(savedDownloads) : []);
  }, [bookmarkKey, downloadsKey]);

  // Persist notes globally (shared resource pool)
  useEffect(() => {
    localStorage.setItem('notesbridge_notes', JSON.stringify(notes));
  }, [notes]);

  // Persist bookmarks under the current user's key
  useEffect(() => {
    if (user?.email) {
      localStorage.setItem(bookmarkKey, JSON.stringify(bookmarks));
    }
  }, [bookmarks, bookmarkKey, user?.email]);

  // Persist recent downloads under the current user's key
  useEffect(() => {
    if (user?.email) {
      localStorage.setItem(downloadsKey, JSON.stringify(recentDownloads));
    }
  }, [recentDownloads, downloadsKey, user?.email]);

  const toggleBookmark = (noteId: string) => {
    setBookmarks((prev) =>
      prev.includes(noteId)
        ? prev.filter(id => id !== noteId)
        : [...prev, noteId]
    );
  };

  const isBookmarked = (noteId: string) => bookmarks.includes(noteId);

  const addNote = (note: Omit<Note, 'id' | 'downloads' | 'rating' | 'date'>) => {
    const newNote: Note = {
      ...note,
      id: Math.random().toString(36).substring(2, 11),
      downloads: 0,
      rating: 0,
      date: new Date().toISOString()
    };
    setNotes(prev => [newNote, ...prev]);
  };

  const updateNote = (noteId: string, updatedData: Partial<Note>) => {
    setNotes(prev => prev.map(note =>
      note.id === noteId ? { ...note, ...updatedData } : note
    ));
  };

  const deleteNote = (noteId: string) => {
    setNotes(prev => prev.filter(note => note.id !== noteId));
    setBookmarks(prev => prev.filter(id => id !== noteId));
    setRecentDownloads(prev => prev.filter(id => id !== noteId));
  };

  const incrementDownload = (noteId: string) => {
    setNotes(prev => prev.map(note =>
      note.id === noteId ? { ...note, downloads: note.downloads + 1 } : note
    ));
  };

  const addRecentDownload = (noteId: string) => {
    setRecentDownloads(prev => {
      const filtered = prev.filter(id => id !== noteId);
      return [noteId, ...filtered].slice(0, 5);
    });
  };

  return (
    <NotesContext.Provider value={{
      notes, bookmarks, recentDownloads,
      toggleBookmark, isBookmarked,
      addNote, updateNote, deleteNote,
      incrementDownload, addRecentDownload
    }}>
      {children}
    </NotesContext.Provider>
  );
};

export const useNotes = () => {
  const context = useContext(NotesContext);
  if (!context) throw new Error('useNotes must be used within a NotesProvider');
  return context;
};
