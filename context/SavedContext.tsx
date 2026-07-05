'use client';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { Opportunity } from '@/data/opportunities';

type SavedContextType = {
    savedOpportunities: Opportunity[];
    saveOpportunity: (opp: Opportunity) => void;
    removeOpportunity: (id: string) => void;
    isSaved: (id: string) => boolean;
};

const SavedContext = createContext<SavedContextType | undefined>(undefined);

export function SavedProvider({ children }: { children: React.ReactNode }) {
    const [savedOpportunities, setSavedOpportunities] = useState<Opportunity[]>([]);

    useEffect(() => {
        const saved = localStorage.getItem('savedOpportunities');
        if (saved) setSavedOpportunities(JSON.parse(saved));
    }, []);

    useEffect(() => {
        localStorage.setItem('savedOpportunities', JSON.stringify(savedOpportunities));
    }, [savedOpportunities]);

    const saveOpportunity = (opp: Opportunity) => {
        if (!savedOpportunities.find(s => s.id === opp.id)) {
            setSavedOpportunities(prev => [...prev, opp]);
        }
    };

    const removeOpportunity = (id: string) => {
        setSavedOpportunities(prev => prev.filter(opp => opp.id !== id));
    };

    const isSaved = (id: string) => savedOpportunities.some(opp => opp.id === id);

    return (
        <SavedContext.Provider value={{ savedOpportunities, saveOpportunity, removeOpportunity, isSaved }}>
            {children}
        </SavedContext.Provider>
    );
}

export const useSaved = () => {
    const context = useContext(SavedContext);
    if (!context) throw new Error('useSaved must be used within SavedProvider');
    return context;
};