export interface Author {
  id: number;
  name: string;
  email?: string;
  role: "USER" | "ADMIN";
}

export interface Comment {
  id: number;
  content: string;
  createdAt: string;
  author: Author;
}

export interface Post {
  id: number;
  title: string;
  content: string;
  excerpt?: string;
  slug: string;
  published: boolean;
  createdAt: string;

  author: Author;

  comments: Comment[];
}