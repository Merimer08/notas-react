export interface Tag {
  id: number;
  name: string;
  slug?: string;
}

export interface Note {
  id: number;
  title: string;
  content: string | null;
  pinned?: boolean;
  is_archived?: boolean;
  tags: Tag[];
  created_at: string;
  updated_at: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
}
