import { useState, useEffect, useCallback } from 'react';
import type { Note, Tag } from '../types';
import * as api from '../services/api';
import { useAuth } from '../auth/AuthContext';

type InTag = Omit<Tag, 'id'>; // si tu UI genera {name}, lo convertimos a string[]

export const useNotes = () => {
  const { token } = useAuth();

  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // filtros/paginación
  const [q, setQ] = useState<string>('');
  const [tags, setTags] = useState<string[]>([]);
  const [page, setPage] = useState<number>(1);
  const [perPage, setPerPage] = useState<number>(10);
  const [total, setTotal] = useState<number>(0);
  const [lastPage, setLastPage] = useState<number>(1);

  const fetchNotes = useCallback(async () => {
    if (!token) { setIsLoading(false); return; }
    try {
      setIsLoading(true);
      setError(null);
      const res = await api.getNotes(token, { q, tags, page, per_page: perPage, sort: '-created_at' });
      setNotes(res.data);
      setTotal(res.meta.total);
      setLastPage(res.meta.last_page);
    } catch (err) {
      setError('Failed to fetch notes.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [token, q, tags, page, perPage]);

  useEffect(() => { fetchNotes(); }, [fetchNotes]);

  const addNote = useCallback(async (noteData: { title: string; content: string; tags: InTag[] }) => {
    if (!token) return;
    try {
      // convertir [{name}] -> ["name"]
      const payload = { ...noteData, tags: (noteData.tags ?? []).map(t => t.name) };
      const newNote = await api.createNote(token, payload);
      // opcional: refrescar o insertar arriba
      setNotes(prev => [newNote, ...prev]);
      setTotal(t => t + 1);
    } catch (err) {
      setError('Failed to create note.');
      console.error(err);
    }
  }, [token]);

  const updateNoteCb = useCallback(async (
    noteId: number,
    noteData: Omit<Note, 'created_at' | 'updated_at' | 'tags'> & { tags: InTag[] }
  ) => {
    if (!token) return;
    try {
      const payload = { ...noteData, tags: (noteData.tags ?? []).map(t => t.name) };
      const updatedNote = await api.updateNote(token, noteId, payload);
      setNotes(prev =>
        prev.map(n => (n.id === noteId ? updatedNote : n))
      );
    } catch (err) {
      setError('Failed to update note.');
      console.error(err);
    }
  }, [token]);

  const deleteNoteCb = useCallback(async (noteId: number) => {
    if (!token) return;
    try {
      await api.deleteNote(token, noteId);
      setNotes(prev => prev.filter(n => n.id !== noteId));
      setTotal(t => Math.max(0, t - 1));
    } catch (err) {
      setError('Failed to delete note.');
      console.error(err);
    }
  }, [token]);

  return {
    notes, isLoading, error,
    addNote, updateNote: updateNoteCb, deleteNote: deleteNoteCb,
    fetchNotes,
    // filtros/paginación expuestos por si los necesitas en UI:
    q, setQ, tags, setTags, page, setPage, perPage, setPerPage, total, lastPage,
  };
};
