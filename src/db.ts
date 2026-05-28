import bcrypt from 'bcryptjs';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  authorId: string;
  publishedAt: string;
}

export interface Comment {
  id: string;
  text: string;
  postId: string;
  userId: string;
}

export const users: User[] = [
  { id: '1', name: 'Alice', email: 'alice@example.com', password: bcrypt.hashSync('secret', 10) },
  { id: '2', name: 'Bob', email: 'bob@example.com', password: bcrypt.hashSync('secret', 10) }
];

export const posts: Post[] = [
  { id: '1', title: 'Hello GraphQL', content: 'First post', authorId: '1', publishedAt: new Date().toISOString() },
  { id: '2', title: 'DataLoader rocks', content: 'N+1 solved', authorId: '2', publishedAt: new Date().toISOString() },
  { id: '3', title: 'JWT auth', content: 'Secure API', authorId: '1', publishedAt: new Date().toISOString() }
];

export const comments: Comment[] = [
  { id: '1', text: 'Great post!', postId: '1', userId: '2' },
  { id: '2', text: 'Thanks', postId: '1', userId: '1' }
];