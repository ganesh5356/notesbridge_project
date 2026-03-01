import React, { useEffect } from 'react';
import { X, Download, FileText, Film, Image as ImageIcon, Book, ExternalLink } from 'lucide-react';
import { Note } from '../data/mockNotes';

interface Props {
    note: Note;
    onClose: () => void;
}

function getFileCategory(fileName?: string): 'pdf' | 'video' | 'image' | 'other' {
    if (!fileName) return 'other';
    const ext = fileName.split('.').pop()?.toLowerCase() ?? '';
    if (['pdf'].includes(ext)) return 'pdf';
    if (['mp4', 'webm', 'ogg', 'mov', 'avi'].includes(ext)) return 'video';
    if (['png', 'jpg', 'jpeg', 'gif', 'bmp', 'svg', 'webp'].includes(ext)) return 'image';
    return 'other';
}

function typeIcon(category: string) {
    if (category === 'pdf') return <FileText className="h-6 w-6 text-red-500" />;
    if (category === 'video') return <Film className="h-6 w-6 text-blue-500" />;
    if (category === 'image') return <ImageIcon className="h-6 w-6 text-green-500" />;
    return <Book className="h-6 w-6 text-gray-500" />;
}

export default function FilePreviewModal({ note, onClose }: Props) {
    const category = getFileCategory(note.fileName);

    // Close on Escape key
    useEffect(() => {
        const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [onClose]);

    const handleDownload = () => {
        if (!note.fileUrl || !note.fileName) return;
        const a = document.createElement('a');
        a.href = note.fileUrl;
        a.download = note.fileName;
        a.click();
    };

    return (
        /* Backdrop */
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
            {/* Modal */}
            <div className="relative bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden border border-gray-200 dark:border-gray-700">

                {/* Header */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-800 flex-shrink-0">
                    <div className="flex items-center gap-3 min-w-0">
                        {typeIcon(category)}
                        <div className="min-w-0">
                            <h2 className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base truncate">{note.title}</h2>
                            <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{note.fileName ?? 'No file'}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0 ml-3">
                        {note.fileUrl && (
                            <button
                                onClick={handleDownload}
                                className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
                            >
                                <Download className="h-4 w-4" />
                                <span className="hidden sm:inline">Download</span>
                            </button>
                        )}
                        <button
                            onClick={onClose}
                            className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors text-gray-500 dark:text-gray-400"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>
                </div>

                {/* Preview Area */}
                <div className="flex-1 overflow-auto p-4 bg-gray-50 dark:bg-gray-800/50 min-h-0">
                    {!note.fileUrl ? (
                        <NoFileMessage />
                    ) : category === 'pdf' ? (
                        <iframe
                            src={note.fileUrl}
                            title={note.title}
                            className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white"
                            style={{ height: '65vh' }}
                        />
                    ) : category === 'video' ? (
                        <video
                            src={note.fileUrl}
                            controls
                            className="w-full max-h-[65vh] rounded-xl border border-gray-200 dark:border-gray-700 bg-black"
                        >
                            Your browser does not support the video tag.
                        </video>
                    ) : category === 'image' ? (
                        <div className="flex items-center justify-center min-h-[40vh]">
                            <img
                                src={note.fileUrl}
                                alt={note.title}
                                className="max-w-full max-h-[65vh] rounded-xl border border-gray-200 dark:border-gray-700 object-contain shadow"
                            />
                        </div>
                    ) : (
                        <UnsupportedPreview note={note} onDownload={handleDownload} />
                    )}
                </div>

                {/* Footer */}
                <div className="px-5 py-3 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-xs text-gray-400 dark:text-gray-500 flex-shrink-0">
                    <span>{note.subject} · Sem {note.semester} · {note.department}</span>
                    <span>Uploaded by {note.uploadedBy}</span>
                </div>
            </div>
        </div>
    );
}

function NoFileMessage() {
    return (
        <div className="flex flex-col items-center justify-center py-20 text-center text-gray-400 dark:text-gray-500">
            <FileText className="h-14 w-14 mb-4 opacity-30" />
            <p className="text-base font-medium">No file attached to this resource.</p>
        </div>
    );
}

function UnsupportedPreview({ note, onDownload }: { note: Note; onDownload: () => void }) {
    return (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
            <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-2xl">
                <FileText className="h-14 w-14 text-gray-400" />
            </div>
            <div>
                <p className="font-semibold text-gray-700 dark:text-gray-200 text-lg">{note.fileName}</p>
                <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
                    Preview is not available for this file type.
                </p>
            </div>
            <button
                onClick={onDownload}
                className="flex items-center gap-2 px-5 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-medium transition-colors"
            >
                <Download className="h-4 w-4" /> Download to view
            </button>
        </div>
    );
}
