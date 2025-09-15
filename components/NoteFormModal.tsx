
import React, { useState, useEffect, useCallback } from 'react';
import type { Note, Tag } from '../types';

interface NoteFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (noteData: { title: string; content: string; tags: Omit<Tag, 'id'>[] }) => void;
  noteToEdit?: Note | null;
}

const NoteFormModal: React.FC<NoteFormModalProps> = ({ isOpen, onClose, onSubmit, noteToEdit }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tagsString, setTagsString] = useState('');

  useEffect(() => {
    if (noteToEdit) {
      setTitle(noteToEdit.title);
      setContent(noteToEdit.content);
      setTagsString(noteToEdit.tags.map(t => t.name).join(', '));
    } else {
      setTitle('');
      setContent('');
      setTagsString('');
    }
  }, [noteToEdit, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const tags = tagsString
      .split(',')
      .map(tag => ({ name: tag.trim().toLowerCase() }))
      .filter(tag => tag.name !== '');

    onSubmit({ title, content, tags });
  };

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50 p-4"
      onClick={handleOverlayClick}
    >
      <div className="bg-surface rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col transform transition-all duration-300 scale-95 opacity-0 animate-fade-in-scale">
        <form onSubmit={handleSubmit} className="flex flex-col h-full">
          <div className="p-6">
            <h2 className="text-2xl font-bold text-text-primary">
              {noteToEdit ? 'Edit Note' : 'Create Note'}
            </h2>
          </div>
          <div className="px-6 flex-grow overflow-y-auto">
            <div className="mb-4">
              <label htmlFor="title" className="block text-sm font-medium text-text-secondary mb-1">
                Title
              </label>
              <input
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-gray-900/50 border-gray-600 rounded-md shadow-sm focus:ring-primary focus:border-primary text-text-primary"
                required
              />
            </div>
            <div className="mb-4">
              <label htmlFor="content" className="block text-sm font-medium text-text-secondary mb-1">
                Content
              </label>
              <textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={10}
                className="w-full bg-gray-900/50 border-gray-600 rounded-md shadow-sm focus:ring-primary focus:border-primary text-text-primary"
              />
            </div>
            <div>
              <label htmlFor="tags" className="block text-sm font-medium text-text-secondary mb-1">
                Tags (comma-separated)
              </label>
              <input
                type="text"
                id="tags"
                value={tagsString}
                onChange={(e) => setTagsString(e.target.value)}
                className="w-full bg-gray-900/50 border-gray-600 rounded-md shadow-sm focus:ring-primary focus:border-primary text-text-primary"
                placeholder="e.g. work, personal, important"
              />
            </div>
          </div>
          <div className="p-6 bg-gray-800/50 flex justify-end space-x-4 rounded-b-lg">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-600 text-sm font-medium rounded-md text-text-primary hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background focus:ring-gray-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background focus:ring-primary"
            >
              {noteToEdit ? 'Save Changes' : 'Create Note'}
            </button>
          </div>
        </form>
      </div>
      <style>{`
        @keyframes fadeInScale {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in-scale {
          animation: fadeInScale 0.2s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default NoteFormModal;
