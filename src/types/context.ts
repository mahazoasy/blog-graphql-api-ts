import type { User as DbUser, Post, Comment } from '../db.js';
import type { userLoader } from '../dataloaders/userLoader.js';

export interface ContextUser {
  id: string;
  email: string;
}

export interface AppContext {
  db: {
    users: DbUser[];
    posts: Post[];
    comments: Comment[];
  };
  user: ContextUser | null;
  loaders: {
    userLoader: ReturnType<typeof userLoader>;
  };
}