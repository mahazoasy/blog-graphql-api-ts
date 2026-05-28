import type { Comment as CommentType } from '../db.js';
import type { AppContext } from '../types/context.js';

export default {
  author: (parent: CommentType, _: unknown, context: AppContext) => {
    return context.loaders.userLoader.load(parent.userId);
  },
  post: (parent: CommentType, _: unknown, context: AppContext) => {
    return context.db.posts.find(p => p.id === parent.postId);
  }
};