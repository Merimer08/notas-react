
import { useState, useEffect, useCallback } from 'react';
import type { Note, Tag } from '../types';
import * as api from '../services/api';

export const useNotes = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchNotes = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const fetchedNotes = await api.getNotes();
      setNotes(fetchedNotes.sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()));
    } catch (err) {
      setError('Failed to fetch notes.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const addNote = useCallback(async (noteData: { title: string; content: string; tags: Omit<Tag, 'id'>[] }) => {
    try {
      const newNote = await api.createNote(noteData);
      setNotes(prevNotes => [newNote, ...prevNotes]);
    } catch (err) {
      setError('Failed to create note.');
      console.error(err);
    }
  }, []);

  const updateNote = useCallback(async (noteId: number, noteData: Omit<Note, 'created_at' | 'updated_at' | 'tags'> & { tags: Omit<Tag, 'id'>[] }) => {
    try {
      const updatedNote = await api.updateNote(noteId, noteData);
      setNotes(prevNotes =>
        prevNotes.map(note => (note.id === noteId ? updatedNote : note))
                 .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
      );
    } catch (err) {
      setError('Failed to update note.');
      console.error(err);
    }
  }, []);

  const deleteNote = useCallback(async (noteId: number) => {
    try {
      await api.deleteNote(noteId);
      setNotes(prevNotes => prevNotes.filter(note => note.id !== noteId));
    } catch (err) {
      setError('Failed to delete note.');
      console.error(err);
    }
  }, []);

  return { notes, isLoading, error, addNote, updateNote, deleteNote, fetchNotes };
};
