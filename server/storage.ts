import { type Waitlist, type InsertWaitlist } from "@shared/schema";

export interface IStorage {
  createWaitlist(entry: InsertWaitlist): Promise<Waitlist>;
}

export class MemStorage implements IStorage {
  private entries: Map<number, Waitlist>;
  private currentId: number;

  constructor() {
    this.entries = new Map();
    this.currentId = 1;
  }

  async createWaitlist(insertEntry: InsertWaitlist): Promise<Waitlist> {
    const id = this.currentId++;
    const entry: Waitlist = { ...insertEntry, id };
    this.entries.set(id, entry);
    return entry;
  }
}

export const storage = new MemStorage();
