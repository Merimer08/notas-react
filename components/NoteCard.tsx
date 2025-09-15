
import React from 'react';
import type { Note } from '../types';
import TagPill from './TagPill';
import { EditIcon } from './icons/EditIcon';
import { TrashIcon } from './icons/TrashIcon';

interface NoteCardProps {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (noteId: number) => void;
}

const NoteCard: React.FC<NoteCardProps> = ({ note, onEdit, onDelete }) => {
    const formattedDate = new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    }).format(new Date(note.updated_at));

  return (
    <div className="bg-surface rounded-lg shadow-lg overflow-hidden flex flex-col h-full transition-transform transform hover:-translate-y-1 hover:shadow-2xl duration-300">
      <div className="p-6 flex-grow">
        <h3 className="text-xl font-semibold text-text-primary mb-2 truncate">{note.title}</h3>
        <p className="text-text-secondary text-sm mb-4 line-clamp-4 flex-grow">
          {note.content}
        </p>
         {note.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {note.tags.map((tag) => (
              <TagPill key={tag.id} name={tag.name} />
            ))}
          </div>
        )}
      </div>
      <div className="px-6 py-4 bg-gray-800/50 flex justify-between items-center">
        <p className="text-xs text-text-secondary">{formattedDate}</p>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => onEdit(note)}
            className="text-text-secondary hover:text-primary transition-colors"
            aria-label="Edit note"
          >
            <EditIcon className="w-5 h-5" />
          </button>
          <button
            onClick={() => onDelete(note.id)}
            className="text-text-secondary hover:text-red-500 transition-colors"
            aria-label="Delete note"
          >
            <TrashIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
