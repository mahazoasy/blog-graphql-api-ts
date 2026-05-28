import bcrypt from 'bcryptjs';
import { users, posts, type Post } from '../db.js';
import { generateToken } from '../auth.js';
import type { AppContext } from '../types/context.js';

interface LoginArgs {
  email: string;
  password: string;
}

interface CreatePostArgs {
  input: { title: string; content: string };
}

interface UpdatePostArgs {
  id: string;
  input: { title?: string; content?: string };
}

interface DeletePostArgs {
  id: string;
}

export default {
  login: (_: unknown, { email, password }: LoginArgs) => {
    const user = users.find(u => u.email === email);
    if (!user || !bcrypt.compareSync(password, user.password)) {
      throw new Error("Invalid credentials");
    }
    const token = generateToken(user);
    return { token, user };
  },
  createPost: (_: unknown, { input }: CreatePostArgs, context: AppContext): Post => {
    if (!context.user) throw new Error("Unauthorized");
    const newPost: Post = {
      id: String(posts.length + 1),
      title: input.title,
      content: input.content,
      authorId: context.user.id,
      publishedAt: new Date().toISOString()
    };
    posts.push(newPost);
    return newPost;
  },
  updatePost: (_: unknown, { id, input }: UpdatePostArgs, context: AppContext): Post => {
    if (!context.user) throw new Error("Unauthorized");
    const postIndex = posts.findIndex(p => p.id === id);
    if (postIndex === -1) throw new Error("Post not found");
    if (posts[postIndex].authorId !== context.user.id) throw new Error("Forbidden");
    const updatedPost = { ...posts[postIndex], ...input };
    posts[postIndex] = updatedPost;
    return updatedPost;
  },
  deletePost: (_: unknown, { id }: DeletePostArgs, context: AppContext): boolean => {
    if (!context.user) throw new Error("Unauthorized");
    const postIndex = posts.findIndex(p => p.id === id);
    if (postIndex === -1) return false;
    if (posts[postIndex].authorId !== context.user.id) throw new Error("Forbidden");
    posts.splice(postIndex, 1);
    return true;
  }
};