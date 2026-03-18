import type { IUserRepo } from '../interfaces/user-repo.interface.js';
import { type User } from '../models/user.model.js';

export class UserMemoryRepo implements IUserRepo  {
  private users: User[] = [];

  save(newUser: User) {
    this.users.push(newUser);
    return newUser;
  }

  getAll() {
    return this.users;
  }

  getById(id: number) {
    return this.users.find(user => user.id === id);
  }

  update(changes: User) {
    const userIndex = this.users.findIndex(user => user.id === changes.id);
    this.users[userIndex] = changes;
    return changes;
  }

  delete(id: number) {
    const wasDeleted = this.getById(id) !== undefined;
    this.users = this.users.filter(user => user.id !== id);
    return wasDeleted;
  }
}
