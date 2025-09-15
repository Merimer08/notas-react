import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/auth/AuthContext';
import type { Note, Tag } from '@/types';
import * as api from '@/services/api';

type InTag = Omit<Tag, 'id'>;

export const useNotes = () => {
  const { token } = useAuth();

  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [q, setQ] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [total, setTotal] = useState(0);
  const [lastPage, setLastPage] = useState(1);

  const fetchNotes = useCallback(async () => {
    if (!token) { setIsLoading(false); return; }
    try {
      setIsLoading(true);
      setError(null);
      const res = await api.getNotes(token, { q, tags, page, per_page: perPage, sort: '-created_at' });
      setNotes(res.data);
      setTotal(res.meta.total);
      setLastPage(res.meta.last_page);
    } catch (e) {
      setError('Failed to fetch notes.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, [token, q, tags, page, perPage]);

  useEffect(() => { fetchNotes(); }, [fetchNotes]);

  const addNote = useCallback(async (noteData: { title: string; content: string; tags: InTag[] }) => {
    if (!token) return;
    try {
      const payload = { ...noteData, tags: (noteData.tags ?? []).map(t => t.name) };
      const newNote = await api.createNote(token, payload);
      setNotes(prev => [newNote, ...prev]);
      setTotal(t => t + 1);
    } catch (e) {
      setError('Failed to create note.');
      console.error(e);
    }
  }, [token]);

  const updateNoteCb = useCallback(async (
    id: number,
    noteData: Omit<Note, 'created_at' | 'updated_at' | 'tags'> & { tags: InTag[] }
  ) => {
    if (!token) return;
    try {
      const payload = { ...noteData, tags: (noteData.tags ?? []).map(t => t.name) };
      const updated = await api.updateNote(token, id, payload);
      setNotes(prev => prev.map(n => (n.id === id ? updated : n)));
    } catch (e) {
      setError('Failed to update note.');
      console.error(e);
    }
  }, [token]);

  const deleteNoteCb = useCallback(async (id: number) => {
    if (!token) return;
    try {
      await api.deleteNote(token, id);
      setNotes(prev => prev.filter(n => n.id !== id));
      setTotal(t => Math.max(0, t - 1));
    } catch (e) {
      setError('Failed to delete note.');
      console.error(e);
    }
  }, [token]);

  return {
    notes, isLoading, error,
    addNote, updateNote: updateNoteCb, deleteNote: deleteNoteCb,
    fetchNotes,
    q, setQ, tags, setTags, page, setPage, perPage, setPerPage, total, lastPage,
  };
};
