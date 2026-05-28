import type { User, Post, Comment } from '../db.js';
import type { AppContext } from '../types/context.js';

export default {
  posts: (parent: User, _: unknown, context: AppContext): Post[] => {
    return context.db.posts.filter(p => p.authorId === parent.id);
  },
  comments: (parent: User, _: unknown, context: AppContext): Comment[] => {
    return context.db.comments.filter(c => c.userId === parent.id);
  }
};