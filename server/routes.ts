import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Score routes
  app.get(api.scores.list.path, async (_req, res) => {
    const scores = await storage.getScores();
    res.json(scores);
  });

  app.post(api.scores.create.path, async (req, res) => {
    try {
      const input = api.scores.create.input.parse(req.body);
      const score = await storage.createScore(input);
      res.status(201).json(score);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  return httpServer;
}

// Seed function (optional, can be called from index.ts or here)
async function seedDatabase() {
  const existingScores = await storage.getScores();
  if (existingScores.length === 0) {
    await storage.createScore({
      playerName: "MathWizard",
      mode: "whole_numbers",
      difficulty: "easy",
      score: 10,
      totalQuestions: 10
    });
    await storage.createScore({
      playerName: "NumberNinja",
      mode: "fractions",
      difficulty: "average",
      score: 8,
      totalQuestions: 10
    });
  }
}

// Call seed on import (or better, in index.ts startup)
seedDatabase().catch(console.error);
