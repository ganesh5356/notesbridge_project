import React, { createContext, useContext, useState, useEffect } from 'react';

export interface DoubtMessage {
    id: string;
    text: string;
    senderName: string;
    senderEmail: string;
    senderRole: 'Junior' | 'Senior';
    timestamp: string;
}

export interface Doubt {
    id: string;
    question: string;
    askedBy: string;
    askedByEmail: string;
    createdAt: string;
    messages: DoubtMessage[];
    resolved: boolean;
}

interface DoubtsContextType {
    doubts: Doubt[];
    addDoubt: (question: string, userName: string, userEmail: string) => void;
    addMessage: (doubtId: string, text: string, senderName: string, senderEmail: string, senderRole: 'Junior' | 'Senior') => void;
    markResolved: (doubtId: string) => void;
}

const DoubtsContext = createContext<DoubtsContextType | undefined>(undefined);

export const DoubtsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [doubts, setDoubts] = useState<Doubt[]>(() => {
        const saved = localStorage.getItem('notesbridge_doubts');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('notesbridge_doubts', JSON.stringify(doubts));
    }, [doubts]);

    const addDoubt = (question: string, userName: string, userEmail: string) => {
        const newDoubt: Doubt = {
            id: Math.random().toString(36).substring(2, 11),
            question,
            askedBy: userName,
            askedByEmail: userEmail,
            createdAt: new Date().toISOString(),
            messages: [],
            resolved: false,
        };
        setDoubts(prev => [newDoubt, ...prev]);
    };

    const addMessage = (
        doubtId: string,
        text: string,
        senderName: string,
        senderEmail: string,
        senderRole: 'Junior' | 'Senior'
    ) => {
        const newMessage: DoubtMessage = {
            id: Math.random().toString(36).substring(2, 11),
            text,
            senderName,
            senderEmail,
            senderRole,
            timestamp: new Date().toISOString(),
        };
        setDoubts(prev =>
            prev.map(d =>
                d.id === doubtId ? { ...d, messages: [...d.messages, newMessage] } : d
            )
        );
    };

    const markResolved = (doubtId: string) => {
        setDoubts(prev =>
            prev.map(d => (d.id === doubtId ? { ...d, resolved: true } : d))
        );
    };

    return (
        <DoubtsContext.Provider value={{ doubts, addDoubt, addMessage, markResolved }}>
            {children}
        </DoubtsContext.Provider>
    );
};

export const useDoubts = () => {
    const context = useContext(DoubtsContext);
    if (!context) throw new Error('useDoubts must be used within a DoubtsProvider');
    return context;
};
