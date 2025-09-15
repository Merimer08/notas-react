import type { Note } from "../types";

const API = import.meta.env.VITE_API_URL; // ej: https://notasml.up.railway.app/api/v1

const auth = (t: string) => ({ Authorization: `Bearer ${t}` });

type Paginated<T> = {
  data: T[];
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
};

export async function getNotes(
  token: string,
  opts?: { q?: string; tags?: string[]; sort?: string; page?: number; per_page?: number }
): Promise<Paginated<Note>> {
  const url = new URL(`${API}/notes`);
  if (opts?.q) url.searchParams.set("q", opts.q);
  if (opts?.tags?.length) url.searchParams.set("tags", opts.tags.join(","));
  if (opts?.sort) url.searchParams.set("sort", opts.sort);           // ej: -created_at | updated_at
  if (opts?.page) url.searchParams.set("page", String(opts.page));
  if (opts?.per_page) url.searchParams.set("per_page", String(opts.per_page));

  const r = await fetch(url.toString(), { headers: auth(token) });
  if (!r.ok) throw new Error("Error al cargar notas");
  return r.json();
}

export async function createNote(
  token: string,
  noteData: { title: string; content?: string; pinned?: boolean; is_archived?: boolean; tags?: string[] }
): Promise<Note> {
  const r = await fetch(`${API}/notes`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...auth(token) },
    body: JSON.stringify(noteData), // tags: ["work","shopping"]
  });
  if (!r.ok) throw new Error("Error al crear nota");
  return r.json();
}

export async function updateNote(
  token: string,
  noteId: number,
  noteData: { title?: string; content?: string; pinned?: boolean; is_archived?: boolean; tags?: string[] }
): Promise<Note> {
  const r = await fetch(`${API}/notes/${noteId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...auth(token) },
    body: JSON.stringify(noteData),
  });
  if (!r.ok) throw new Error("Error al actualizar nota");
  return r.json();
}

export async function deleteNote(token: string, noteId: number): Promise<void> {
  const r = await fetch(`${API}/notes/${noteId}`, {
    method: "DELETE",
    headers: auth(token),
  });
  if (!r.ok) throw new Error("Error al eliminar nota");
  // 204 → no body
}
