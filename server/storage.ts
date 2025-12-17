import { type User, type InsertUser, type Paste, type InsertPaste } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getPaste(id: string): Promise<Paste | undefined>;
  createPaste(paste: InsertPaste): Promise<Paste>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private pastes: Map<string, Paste>;

  constructor() {
    this.users = new Map();
    this.pastes = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getPaste(id: string): Promise<Paste | undefined> {
    return this.pastes.get(id);
  }

  async createPaste(insertPaste: InsertPaste): Promise<Paste> {
    const id = this.generateShortId();
    const paste: Paste = {
      id,
      content: insertPaste.content,
      createdAt: new Date(),
    };
    this.pastes.set(id, paste);
    return paste;
  }

  private generateShortId(): string {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let id = '';
    for (let i = 0; i < 8; i++) {
      id += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return id;
  }
}

export const storage = new MemStorage();
