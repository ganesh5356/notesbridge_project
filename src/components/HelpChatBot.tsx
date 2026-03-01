import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot } from 'lucide-react';

// ─── Knowledge Base ───────────────────────────────────────────────
type QA = { keywords: string[]; answer: string };

const knowledgeBase: QA[] = [
    {
        keywords: ['what', 'notesbridge', 'project', 'about', 'platform', 'app'],
        answer:
            'NotesBridge is an academic knowledge-sharing platform that connects senior and junior students. Seniors upload study materials, past papers, and notes. Juniors browse and download them for free. Seniors can also answer doubts posted by juniors through the built-in chat system.',
    },
    {
        keywords: ['register', 'signup', 'sign up', 'create account', 'join'],
        answer:
            'To register, click "Sign Up Free" on the homepage or navbar. Fill in your name, email, password, and choose your role — Junior (to learn) or Senior (to share). After submitting, you\'ll see a success message and be redirected to the Login page.',
    },
    {
        keywords: ['login', 'sign in', 'log in', 'access', 'enter'],
        answer:
            'Go to the Login page and enter the email and password you used during registration. You must register first before logging in. After a successful login you\'ll be taken to your dashboard.',
    },
    {
        keywords: ['junior', 'student', 'learner'],
        answer:
            'Juniors can: browse and download all notes uploaded by seniors, bookmark materials for later, post doubts in the "Ask Doubts" chat and get answers from seniors, and view and resolve their own doubts.',
    },
    {
        keywords: ['senior', 'teacher', 'mentor', 'upload'],
        answer:
            'Seniors can: upload notes, past papers, and study materials, answer doubts posted by juniors in the Doubts section, view all junior doubts, and manage their uploaded content.',
    },
    {
        keywords: ['upload', 'share', 'add notes', 'post notes'],
        answer:
            'Only Senior users can upload notes. Go to Dashboard → Upload (sidebar). Fill in the title, subject, description, and attach your file. Your upload will immediately be visible to all juniors.',
    },
    {
        keywords: ['download', 'get notes', 'access notes'],
        answer:
            'Junior (and all) users can download any notes from Dashboard → Browse Notes. Click on a note card and hit the Download button. There are no fees — everything is free.',
    },
    {
        keywords: ['browse', 'search', 'find', 'discover', 'explore'],
        answer:
            'Go to Dashboard → Browse Notes. You can search by keyword, filter by subject, and sort by date or downloads. Click any note card to see details and download.',
    },
    {
        keywords: ['bookmark', 'save', 'favourite', 'favorite'],
        answer:
            'On any note card, click the bookmark icon to save it for later. Access all your saved notes anytime from Dashboard → Bookmarks.',
    },
    {
        keywords: ['doubt', 'ask', 'question', 'help', 'chat'],
        answer:
            'Juniors can post doubts from Dashboard → Ask Doubts. Click "Ask a Doubt", type your question, and submit. All seniors will see it and can reply. You\'ll see only your own doubts; seniors see every doubt. Once a senior replies, you can mark it as Resolved.',
    },
    {
        keywords: ['profile', 'edit profile', 'update', 'name', 'role'],
        answer:
            'Go to Dashboard → Profile. Click "Edit Profile" to update your name or role. Your email cannot be changed. Click "Save Changes" when done.',
    },
    {
        keywords: ['password', 'forgot', 'reset'],
        answer:
            'Password reset is not yet available. If you forget your password, you can register again with the same email (make sure to use a different password this time, or clear your browser storage first).',
    },
    {
        keywords: ['theme', 'dark', 'light', 'mode'],
        answer:
            'You can toggle between dark and light mode using the moon/sun icon in the navbar or the dashboard top bar.',
    },
    {
        keywords: ['my uploads', 'uploaded', 'own files'],
        answer:
            'Go to Dashboard → My Uploads to see all files you have uploaded. Note: only your own uploads are shown here — not everyone\'s.',
    },
    {
        keywords: ['contact', 'support', 'email', 'reach'],
        answer:
            'You can reach us at support@notesbridge.edu or info@notesbridge.edu. You can also call +91 98765 43210. Our office is at Tech Campus, Building C, Bangalore, Karnataka 560001, India.',
    },
    {
        keywords: ['zencode', 'developer', 'developed', 'team', 'who made', 'who built'],
        answer:
            'NotesBridge was developed by ZenCode & Team — a passionate group of student developers who believe in making academic resources accessible to everyone.',
    },
    {
        keywords: ['free', 'cost', 'price', 'pay', 'subscription'],
        answer:
            'NotesBridge is completely free for all users — juniors and seniors alike. There are no subscriptions, no hidden fees, and no paywalls.',
    },
    {
        keywords: ['data', 'storage', 'save', 'localStorage', 'persist', 'browser'],
        answer:
            'NotesBridge stores your data (notes, doubts, account) in your browser\'s localStorage. This means your data is private to your device and browser. Clearing browser storage will remove it.',
    },
    {
        keywords: ['resolve', 'resolved', 'close doubt', 'mark resolved'],
        answer:
            'Once a senior replies to your doubt, a "Mark as Resolved" button will appear. Click it to close the doubt thread. This helps your doubt list stay clean and organised.',
    },
    {
        keywords: ['logout', 'log out', 'sign out'],
        answer:
            'Click the Logout button in the sidebar (dashboard) or the navbar (homepage) to securely log out of NotesBridge.',
    },
];

const FALLBACK =
    "I'm only able to answer questions about NotesBridge. Please ask me about features like registration, login, uploading notes, browsing, doubts, or the project itself!";

function getBotResponse(input: string): string {
    const lower = input.toLowerCase();
    for (const qa of knowledgeBase) {
        if (qa.keywords.some(k => lower.includes(k))) return qa.answer;
    }
    return FALLBACK;
}
// ─────────────────────────────────────────────────────────────────

interface Message {
    id: number;
    from: 'user' | 'bot';
    text: string;
}

export default function HelpChatBot() {
    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 0,
            from: 'bot',
            text: '👋 Hi! I\'m the NotesBridge Help Assistant. Ask me anything about this project — registration, features, how to use it, and more!',
        },
    ]);
    const [input, setInput] = useState('');
    const bottomRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (open) {
            setTimeout(() => {
                bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
                inputRef.current?.focus();
            }, 100);
        }
    }, [open, messages]);

    const handleSend = () => {
        const text = input.trim();
        if (!text) return;

        const userMsg: Message = { id: Date.now(), from: 'user', text };
        const botMsg: Message = {
            id: Date.now() + 1,
            from: 'bot',
            text: getBotResponse(text),
        };

        setMessages(prev => [...prev, userMsg, botMsg]);
        setInput('');
    };

    return (
        <>
            {/* Chat Window */}
            {open && (
                <div
                    className="fixed bottom-20 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 max-h-[70vh] flex flex-col bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden"
                    style={{ maxWidth: '24rem' }}
                >
                    {/* Header */}
                    <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-primary-600 to-indigo-600 flex-shrink-0">
                        <div className="flex items-center gap-2">
                            <div className="p-1.5 bg-white/20 rounded-lg">
                                <Bot className="h-4 w-4 text-white" />
                            </div>
                            <div>
                                <p className="text-white font-semibold text-sm">NotesBridge Help</p>
                                <p className="text-primary-100 text-xs">Ask about this project only</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setOpen(false)}
                            className="p-1.5 hover:bg-white/20 rounded-lg transition-colors text-white"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-gray-50 dark:bg-gray-800/50">
                        {messages.map(msg => (
                            <div
                                key={msg.id}
                                className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                {msg.from === 'bot' && (
                                    <div className="h-6 w-6 rounded-full bg-gradient-to-br from-primary-500 to-indigo-500 flex items-center justify-center flex-shrink-0 mt-0.5 mr-2">
                                        <Bot className="h-3.5 w-3.5 text-white" />
                                    </div>
                                )}
                                <div
                                    className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm leading-relaxed ${msg.from === 'user'
                                            ? 'bg-primary-600 text-white rounded-br-sm'
                                            : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-100 dark:border-gray-700 rounded-bl-sm shadow-sm'
                                        }`}
                                >
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        <div ref={bottomRef} />
                    </div>

                    {/* Input */}
                    <div className="flex gap-2 px-3 py-3 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 flex-shrink-0">
                        <input
                            ref={inputRef}
                            type="text"
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && handleSend()}
                            placeholder="Ask about NotesBridge..."
                            className="flex-1 px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                        />
                        <button
                            onClick={handleSend}
                            className="p-2 bg-primary-600 hover:bg-primary-700 text-white rounded-xl transition-colors flex-shrink-0"
                        >
                            <Send className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            )}

            {/* Floating Button */}
            <button
                onClick={() => setOpen(v => !v)}
                className="fixed bottom-4 right-4 sm:right-6 z-50 flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-primary-600 to-indigo-600 hover:from-primary-700 hover:to-indigo-700 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all font-medium text-sm"
                aria-label="Open Help Chat"
            >
                {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
                <span className="hidden sm:inline">{open ? 'Close' : 'Help'}</span>
            </button>
        </>
    );
}
