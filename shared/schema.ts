import { pgTable, text, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===
export const scores = pgTable("scores", {
  id: serial("id").primaryKey(),
  playerName: text("player_name").notNull().default("Player"),
  mode: text("mode").notNull(), // 'whole_numbers', 'fractions', 'decimals', 'money', 'integers'
  difficulty: text("difficulty").notNull(), // 'easy', 'average', 'difficult'
  score: integer("score").notNull(),
  totalQuestions: integer("total_questions").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// === BASE SCHEMAS ===
export const insertScoreSchema = createInsertSchema(scores).omit({ id: true, createdAt: true });

// === EXPLICIT API CONTRACT TYPES ===
export type Score = typeof scores.$inferSelect;
export type InsertScore = z.infer<typeof insertScoreSchema>;

export type CreateScoreRequest = InsertScore;
export type ScoreResponse = Score;
export type ScoresListResponse = Score[];
