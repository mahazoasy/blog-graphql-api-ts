import { users, posts, type Post } from '../db.js';
import type { AppContext } from '../types/context.js';

export default {
  users: () => users,
  user: (_: unknown, { id }: { id: string }) => users.find(u => u.id === id),
  posts: (_: unknown, { page = 1, limit = 10 }: { page?: number; limit?: number }) => {
    const start = (page - 1) * limit;
    const end = start + limit;
    const paginatedPosts = posts.slice(start, end);
    const totalCount = posts.length;
    const totalPages = Math.ceil(totalCount / limit);

    return {
      edges: paginatedPosts.map(post => ({
        node: post,
        cursor: post.id
      })),
      pageInfo: {
        hasNextPage: end < totalCount,
        hasPreviousPage: start > 0,
        currentPage: page,
        totalPages,
        totalCount
      }
    };
  },
  post: (_: unknown, { id }: { id: string }) => posts.find(p => p.id === id),
  me: (_: unknown, __: unknown, context: AppContext) => {
    if (!context.user) throw new Error("Not authenticated");
    return users.find(u => u.id === context.user!.id);
  }
};