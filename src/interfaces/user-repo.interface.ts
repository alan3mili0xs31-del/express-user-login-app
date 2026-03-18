import type { User } from "../models/user.model.js";

export interface IUserRepo {
  save(user: User): User;
  getAll(): User[];
  getById(id: number): User | undefined;
  update(changes: User): User;
  delete(id: number): boolean;
}
