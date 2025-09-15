
import React, { useState, useCallback } from 'react';
import { useNotes } from './src/hooks/useNotes';
import type { Note, Tag } from './types';
import Header from './components/Header';
import NoteCard from './components/NoteCard';
import NoteFormModal from './components/NoteFormModal';
import ConfirmDeleteModal from './components/ConfirmDeleteModal';
import Spinner from './components/Spinner';
import { PlusIcon } from './components/icons/PlusIcon';

const App: React.FC = () => {
  const { notes, isLoading, error, addNote, updateNote, deleteNote } = useNotes();
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [noteToDelete, setNoteToDelete] = useState<number | null>(null);

  const handleOpenCreateForm = useCallback(() => {
    setSelectedNote(null);
    setIsFormModalOpen(true);
  }, []);

  const handleOpenEditForm = useCallback((note: Note) => {
    setSelectedNote(note);
    setIsFormModalOpen(true);
  }, []);

  const handleOpenDeleteConfirm = useCallback((noteId: number) => {
    setNoteToDelete(noteId);
    setIsDeleteModalOpen(true);
  }, []);

  const handleCloseModals = useCallback(() => {
    setIsFormModalOpen(false);
    setIsDeleteModalOpen(false);
    setSelectedNote(null);
    setNoteToDelete(null);
  }, []);

  const handleFormSubmit = async (noteData: { title: string; content: string; tags: Omit<Tag, 'id'>[] }) => {
    if (selectedNote) {
      await updateNote(selectedNote.id, { ...noteData, id: selectedNote.id });
    } else {
      await addNote(noteData);
    }
    handleCloseModals();
  };

  const handleDeleteConfirm = async () => {
    if (noteToDelete !== null) {
      await deleteNote(noteToDelete);
    }
    handleCloseModals();
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      <Header onNewNote={handleOpenCreateForm} />
      <main className="container mx-auto p-4 md:p-8">
        {isLoading && (
          <div className="flex justify-center items-center h-64">
            <Spinner />
          </div>
        )}
        {error && <p className="text-center text-red-400">{error}</p>}
        {!isLoading && !error && notes.length === 0 && (
            <div className="text-center py-20">
                <h2 className="text-2xl font-semibold text-text-primary mb-4">No notes yet!</h2>
                <p className="text-text-secondary mb-6">Click the button below to create your first note.</p>
                <button
                    onClick={handleOpenCreateForm}
                    className="bg-primary hover:bg-indigo-500 text-white font-bold py-2 px-4 rounded-lg inline-flex items-center transition-colors duration-300"
                >
                    <PlusIcon className="w-5 h-5 mr-2" />
                    Create First Note
                </button>
            </div>
        )}
        {!isLoading && !error && notes.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {notes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={handleOpenEditForm}
                onDelete={handleOpenDeleteConfirm}
              />
            ))}
          </div>
        )}
      </main>

      <NoteFormModal
        isOpen={isFormModalOpen}
        onClose={handleCloseModals}
        onSubmit={handleFormSubmit}
        noteToEdit={selectedNote}
      />

      <ConfirmDeleteModal
        isOpen={isDeleteModalOpen}
        onClose={handleCloseModals}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
};

export default App;
