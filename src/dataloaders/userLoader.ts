import DataLoader from 'dataloader';
import { users, type User } from '../db.js';

export const userLoader = () =>
  new DataLoader<string, User | null>(async (userIds) => {
    const userMap = new Map<string, User>();
    users.forEach(user => userMap.set(user.id, user));
    return userIds.map(id => userMap.get(id) || null);
  });