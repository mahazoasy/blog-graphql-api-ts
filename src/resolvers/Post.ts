import type { Post, Comment } from '../db.js';
import type { AppContext } from '../types/context.js';

export default {
  author: (parent: Post, _: unknown, context: AppContext) => {
    return context.loaders.userLoader.load(parent.authorId);
  },
  comments: (parent: Post, _: unknown, context: AppContext): Comment[] => {
    return context.db.comments.filter(c => c.postId === parent.id);
  }
};