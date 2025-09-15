
import type { Note, Tag } from '../types';

// --- MOCK DATABASE ---
let mockNotes: Note[] = [
  {
    id: 1,
    title: 'Meeting Notes',
    content: 'Discussed Q3 roadmap and new project milestones. Key takeaways: focus on user feedback, iterate on the design, and allocate more resources to testing.',
    tags: [{ id: 1, name: 'work' }, { id: 2, name: 'project-x' }],
    created_at: '2023-10-26T10:00:00Z',
    updated_at: '2023-10-26T10:30:00Z',
  },
  {
    id: 2,
    title: 'Grocery List',
    content: 'Milk, Bread, Eggs, Cheese, Apples, Bananas',
    tags: [{ id: 3, name: 'personal' }, { id: 4, name: 'shopping' }],
    created_at: '2023-10-25T15:20:00Z',
    updated_at: '2023-10-25T15:20:00Z',
  },
  {
    id: 3,
    title: 'Book Ideas',
    content: 'A sci-fi novel about a colony on Mars discovering ancient alien technology.',
    tags: [{ id: 5, name: 'creative' }, { id: 6, name: 'writing' }],
    created_at: '2023-10-24T11:45:00Z',
    updated_at: '2023-10-27T12:00:00Z',
  },
    {
    id: 4,
    title: 'Workout Plan',
    content: 'Monday: Chest & Triceps\nWednesday: Back & Biceps\nFriday: Legs & Shoulders',
    tags: [{ id: 3, name: 'personal' }, { id: 7, name: 'health' }],
    created_at: '2023-10-23T08:00:00Z',
    updated_at: '2023-10-23T08:00:00Z',
  },
];
let nextNoteId = 5;
let nextTagId = 8;
const existingTags = new Map<string, Tag>([
    ['work', {id: 1, name: 'work'}],
    ['project-x', {id: 2, name: 'project-x'}],
    ['personal', {id: 3, name: 'personal'}],
    ['shopping', {id: 4, name: 'shopping'}],
    ['creative', {id: 5, name: 'creative'}],
    ['writing', {id: 6, name: 'writing'}],
    ['health', {id: 7, name: 'health'}],
]);
// --- END MOCK DATABASE ---

const simulateDelay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// NOTE: In a real application, you would replace these mock functions with actual `fetch` calls
// to your Laravel API, e.g., fetch('/api/v1/notes'). You would also handle authentication
// (e.g., sending credentials or a token with each request).

export const getNotes = async (): Promise<Note[]> => {
  await simulateDelay(500);
  console.log('API: Fetching all notes');
  return [...mockNotes];
};

export const createNote = async (noteData: { title: string; content: string; tags: Omit<Tag, 'id'>[] }): Promise<Note> => {
  await simulateDelay(300);
  console.log('API: Creating note', noteData);
  const now = new Date().toISOString();
  
  const resolvedTags: Tag[] = noteData.tags.map(tag => {
      if (existingTags.has(tag.name.toLowerCase())) {
          return existingTags.get(tag.name.toLowerCase())!;
      }
      const newTag: Tag = { id: nextTagId++, name: tag.name.toLowerCase() };
      existingTags.set(newTag.name, newTag);
      return newTag;
  });

  const newNote: Note = {
    id: nextNoteId++,
    title: noteData.title,
    content: noteData.content,
    tags: resolvedTags,
    created_at: now,
    updated_at: now,
  };
  mockNotes.push(newNote);
  return newNote;
};

export const updateNote = async (noteId: number, noteData: Omit<Note, 'created_at' | 'updated_at' | 'tags'> & { tags: Omit<Tag, 'id'>[] }): Promise<Note> => {
  await simulateDelay(300);
  console.log('API: Updating note', noteId, noteData);
  const noteIndex = mockNotes.findIndex(note => note.id === noteId);
  if (noteIndex === -1) {
    throw new Error('Note not found');
  }

  const resolvedTags: Tag[] = noteData.tags.map(tag => {
      if (existingTags.has(tag.name.toLowerCase())) {
          return existingTags.get(tag.name.toLowerCase())!;
      }
      const newTag: Tag = { id: nextTagId++, name: tag.name.toLowerCase() };
      existingTags.set(newTag.name, newTag);
      return newTag;
  });

  const updatedNote = {
    ...mockNotes[noteIndex],
    ...noteData,
    tags: resolvedTags,
    updated_at: new Date().toISOString(),
  };
  mockNotes[noteIndex] = updatedNote;
  return updatedNote;
};

export const deleteNote = async (noteId: number): Promise<{ message: string }> => {
  await simulateDelay(300);
  console.log('API: Deleting note', noteId);
  const noteIndex = mockNotes.findIndex(note => note.id === noteId);
  if (noteIndex === -1) {
    throw new Error('Note not found');
  }
  mockNotes.splice(noteIndex, 1);
  return { message: 'Note deleted successfully' };
};
