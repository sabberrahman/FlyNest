import { useState, useEffect } from 'react';
import { Note } from '@/types';

const STORAGE_KEY = 'devnest_notes';

const initialNotes: Note[] = [
  {
    id: '1',
    title: 'Project Ideas',
    content: 'Build a task management app with real-time collaboration features. Include drag-and-drop functionality and calendar integration.',
    color: 'bg-accent',
    createdAt: '2026-01-15',
    updatedAt: '2026-01-15',
  },
  {
    id: '2',
    title: 'Meeting Notes',
    content: 'Discussed the Q1 roadmap with the team. Key priorities: improve onboarding flow, add analytics dashboard, mobile app beta launch.',
    color: 'bg-success/10',
    createdAt: '2026-01-18',
    updatedAt: '2026-01-18',
  },
  {
    id: '3',
    title: 'Learning Goals',
    content: 'Complete the advanced TypeScript course. Practice React patterns: compound components, render props, custom hooks.',
    color: 'bg-warning/10',
    createdAt: '2026-01-20',
    updatedAt: '2026-01-20',
  },
  {
    id: '4',
    title: 'Quick Tips',
    content: 'Use CSS Grid for complex layouts. Prefer composition over inheritance. Write tests for critical paths first.',
    color: 'bg-info/10',
    createdAt: '2026-01-21',
    updatedAt: '2026-01-21',
  },
];

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setNotes(JSON.parse(stored));
    } else {
      setNotes(initialNotes);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialNotes));
    }
  }, []);

  const saveNotes = (newNotes: Note[]) => {
    setNotes(newNotes);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newNotes));
  };

  const addNote = (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date().toISOString().split('T')[0];
    const newNote: Note = {
      ...note,
      id: Date.now().toString(),
      createdAt: now,
      updatedAt: now,
    };
    saveNotes([...notes, newNote]);
    return newNote;
  };

  const updateNote = (id: string, updates: Partial<Note>) => {
    const newNotes = notes.map((note) =>
      note.id === id
        ? { ...note, ...updates, updatedAt: new Date().toISOString().split('T')[0] }
        : note
    );
    saveNotes(newNotes);
  };

  const deleteNote = (id: string) => {
    saveNotes(notes.filter((note) => note.id !== id));
  };

  return { notes, addNote, updateNote, deleteNote };
}
