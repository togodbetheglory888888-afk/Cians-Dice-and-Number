import { db } from "./db";
import { scores, type InsertScore, type Score } from "@shared/schema";

export interface IStorage {
  createScore(score: InsertScore): Promise<Score>;
  getScores(): Promise<Score[]>;
}

export class DatabaseStorage implements IStorage {
  async createScore(insertScore: InsertScore): Promise<Score> {
    const [score] = await db.insert(scores).values(insertScore).returning();
    return score;
  }

  async getScores(): Promise<Score[]> {
    return await db.select().from(scores).orderBy(scores.score);
  }
}

export const storage = new DatabaseStorage();
