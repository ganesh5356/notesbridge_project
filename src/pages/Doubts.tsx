import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useDoubts } from '../context/DoubtsContext';
import PageTransition from '../components/PageTransition';
import { MessageCircle, Send, CheckCircle, ChevronDown, ChevronUp, Plus, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

function getTimeAgo(iso: string) {
    const diff = Date.now() - new Date(iso).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'just now';
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    return `${Math.floor(hrs / 24)}d ago`;
}

export default function Doubts() {
    const { user } = useAuth();
    const { doubts, addDoubt, addMessage, markResolved } = useDoubts();

    const [showAskForm, setShowAskForm] = useState(false);
    const [newQuestion, setNewQuestion] = useState('');
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [replyTexts, setReplyTexts] = useState<Record<string, string>>({});
    const messagesEndRef = useRef<HTMLDivElement | null>(null);

    const isJunior = user?.role === 'Junior';
    const isSenior = user?.role === 'Senior';

    // Seniors see all doubts; juniors see ONLY their own doubts
    const visibleDoubts = isSenior
        ? doubts
        : doubts.filter(d => d.askedByEmail === user?.email);

    useEffect(() => {
        if (expandedId) {
            setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
        }
    }, [expandedId, doubts]);

    const handleAskDoubt = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newQuestion.trim()) return;
        addDoubt(newQuestion.trim(), user!.name, user!.email);
        setNewQuestion('');
        setShowAskForm(false);
        toast.success('Your doubt has been posted to all seniors!');
    };

    const handleSendReply = (doubtId: string) => {
        const text = replyTexts[doubtId]?.trim();
        if (!text) return;
        addMessage(doubtId, text, user!.name, user!.email, user!.role as 'Junior' | 'Senior');
        setReplyTexts(prev => ({ ...prev, [doubtId]: '' }));
        toast.success(isSenior ? 'Reply sent!' : 'Message sent!');
    };

    return (
        <PageTransition className="space-y-6 max-w-3xl mx-auto">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Ask Doubts</h1>
                    <p className="mt-1 text-gray-500 dark:text-gray-400">
                        {isJunior ? 'Post your doubts — seniors will respond.' : 'Help juniors by answering their doubts.'}
                    </p>
                </div>
                {isJunior && (
                    <button
                        onClick={() => setShowAskForm(v => !v)}
                        className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-medium shadow-sm transition-all"
                    >
                        {showAskForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                        {showAskForm ? 'Cancel' : 'Ask a Doubt'}
                    </button>
                )}
            </div>

            {/* Ask Form — Juniors only */}
            <AnimatePresence>
                {showAskForm && isJunior && (
                    <motion.form
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        onSubmit={handleAskDoubt}
                        className="bg-white dark:bg-gray-800 rounded-2xl border border-primary-200 dark:border-primary-800 p-5 shadow-sm space-y-3"
                    >
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                            What's your doubt?
                        </label>
                        <textarea
                            required
                            rows={3}
                            value={newQuestion}
                            onChange={e => setNewQuestion(e.target.value)}
                            placeholder="e.g. What is the difference between TCP and UDP?"
                            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                        />
                        <div className="flex justify-end">
                            <button
                                type="submit"
                                className="flex items-center gap-2 px-5 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-xl transition-colors"
                            >
                                <Send className="h-4 w-4" /> Post Doubt
                            </button>
                        </div>
                    </motion.form>
                )}
            </AnimatePresence>

            {/* Doubts List */}
            {visibleDoubts.length === 0 ? (
                <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700">
                    <MessageCircle className="h-14 w-14 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                    <h3 className="text-xl font-medium text-gray-900 dark:text-white">No doubts yet</h3>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        {isJunior ? 'Be the first to ask a doubt!' : 'No doubts from juniors yet.'}
                    </p>
                </div>
            ) : (
                <div className="space-y-4">
                    {visibleDoubts.map(doubt => {
                        const isExpanded = expandedId === doubt.id;
                        const replyCount = doubt.messages.length;
                        const canReply = isSenior || doubt.askedByEmail === user?.email;

                        return (
                            <motion.div
                                key={doubt.id}
                                layout
                                className={`bg-white dark:bg-gray-800 rounded-2xl border shadow-sm transition-colors ${doubt.resolved
                                    ? 'border-green-200 dark:border-green-800'
                                    : 'border-gray-100 dark:border-gray-700'
                                    }`}
                            >
                                {/* Doubt Header */}
                                <div
                                    className="p-5 cursor-pointer"
                                    onClick={() => setExpandedId(isExpanded ? null : doubt.id)}
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 flex-wrap mb-1">
                                                <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
                                                    Junior
                                                </span>
                                                <span className="text-xs text-gray-400 dark:text-gray-500">{doubt.askedBy}</span>
                                                <span className="text-xs text-gray-400 dark:text-gray-500">· {getTimeAgo(doubt.createdAt)}</span>
                                                {doubt.resolved && (
                                                    <span className="flex items-center gap-1 text-xs font-medium text-green-600 dark:text-green-400">
                                                        <CheckCircle className="h-3 w-3" /> Resolved
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-gray-900 dark:text-white font-medium leading-snug">{doubt.question}</p>
                                            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                                                {replyCount} {replyCount === 1 ? 'reply' : 'replies'}
                                            </p>
                                        </div>
                                        <div className="flex-shrink-0 text-gray-400">
                                            {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                                        </div>
                                    </div>
                                </div>

                                {/* Chat Section */}
                                <AnimatePresence>
                                    {isExpanded && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="px-5 pb-2 border-t border-gray-100 dark:border-gray-700">
                                                {/* Messages */}
                                                <div className="py-4 space-y-3 max-h-72 overflow-y-auto">
                                                    {doubt.messages.length === 0 ? (
                                                        <p className="text-center text-sm text-gray-400 dark:text-gray-500 py-4">
                                                            No replies yet. {isSenior ? 'Be the first senior to help!' : 'Waiting for a senior to respond...'}
                                                        </p>
                                                    ) : (
                                                        doubt.messages.map(msg => {
                                                            const isOwn = msg.senderEmail === user?.email;
                                                            return (
                                                                <div
                                                                    key={msg.id}
                                                                    className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
                                                                >
                                                                    <div
                                                                        className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm ${isOwn
                                                                            ? 'bg-primary-500 text-white rounded-br-sm'
                                                                            : msg.senderRole === 'Senior'
                                                                                ? 'bg-emerald-50 dark:bg-emerald-900/30 text-gray-900 dark:text-white border border-emerald-200 dark:border-emerald-800 rounded-bl-sm'
                                                                                : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-bl-sm'
                                                                            }`}
                                                                    >
                                                                        <p className={`text-xs font-semibold mb-1 ${isOwn ? 'text-primary-100' : msg.senderRole === 'Senior' ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-500 dark:text-gray-400'}`}>
                                                                            {isOwn ? 'You' : `${msg.senderName} (${msg.senderRole})`}
                                                                        </p>
                                                                        <p className="leading-relaxed">{msg.text}</p>
                                                                        <p className={`text-xs mt-1 ${isOwn ? 'text-primary-200' : 'text-gray-400 dark:text-gray-500'}`}>
                                                                            {getTimeAgo(msg.timestamp)}
                                                                        </p>
                                                                    </div>
                                                                </div>
                                                            );
                                                        })
                                                    )}
                                                    <div ref={messagesEndRef} />
                                                </div>

                                                {/* Reply Input */}
                                                {canReply && !doubt.resolved && (
                                                    <div className="flex gap-2 pb-4">
                                                        <input
                                                            type="text"
                                                            value={replyTexts[doubt.id] || ''}
                                                            onChange={e => setReplyTexts(prev => ({ ...prev, [doubt.id]: e.target.value }))}
                                                            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSendReply(doubt.id)}
                                                            placeholder={isSenior ? 'Write your answer...' : 'Add a follow-up message...'}
                                                            className="flex-1 px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                                                        />
                                                        <button
                                                            onClick={() => handleSendReply(doubt.id)}
                                                            className="p-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-xl transition-colors flex-shrink-0"
                                                        >
                                                            <Send className="h-4 w-4" />
                                                        </button>
                                                    </div>
                                                )}

                                                {/* Mark Resolved — Junior who asked can mark resolved */}
                                                {!doubt.resolved && doubt.askedByEmail === user?.email && doubt.messages.some(m => m.senderRole === 'Senior') && (
                                                    <div className="pb-4">
                                                        <button
                                                            onClick={() => { markResolved(doubt.id); toast.success('Doubt marked as resolved!'); }}
                                                            className="w-full flex items-center justify-center gap-2 py-2 border-2 border-green-400 text-green-600 dark:text-green-400 rounded-xl hover:bg-green-50 dark:hover:bg-green-900/20 font-medium transition-colors text-sm"
                                                        >
                                                            <CheckCircle className="h-4 w-4" /> Mark as Resolved
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>
            )}
        </PageTransition>
    );
}
