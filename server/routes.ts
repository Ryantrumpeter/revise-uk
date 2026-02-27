import type { Express, Request, Response } from "express";
import { createServer, type Server } from "node:http";
import {
  createUser,
  getUserByEmail,
  getUserById,
  verifyPassword,
  saveExamResult,
  getUserStats,
  getRecentScores,
  saveSubjectSuggestion,
} from "./storage";

declare module "express-session" {
  interface SessionData {
    userId: number;
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/auth/register", async (req: Request, res: Response) => {
    try {
      const { name, email, password } = req.body;

      if (!name || !email || !password) {
        return res.status(400).json({ message: "All fields are required" });
      }

      if (password.length < 6) {
        return res
          .status(400)
          .json({ message: "Password must be at least 6 characters" });
      }

      const existing = await getUserByEmail(email);
      if (existing) {
        return res
          .status(409)
          .json({ message: "An account with this email already exists" });
      }

      const user = await createUser({ name, email, password });
      req.session.userId = user.id;

      return res.status(201).json({
        id: user.id,
        name: user.name,
        email: user.email,
      });
    } catch (err) {
      console.error("Register error:", err);
      return res.status(500).json({ message: "Registration failed" });
    }
  });

  app.post("/api/auth/login", async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res
          .status(400)
          .json({ message: "Email and password are required" });
      }

      const user = await getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      const valid = await verifyPassword(password, user.password_hash);
      if (!valid) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      req.session.userId = user.id;

      return res.json({
        id: user.id,
        name: user.name,
        email: user.email,
      });
    } catch (err) {
      console.error("Login error:", err);
      return res.status(500).json({ message: "Login failed" });
    }
  });

  app.post("/api/auth/logout", (req: Request, res: Response) => {
    req.session.destroy(() => {
      res.json({ message: "Logged out" });
    });
  });

  app.get("/api/auth/me", async (req: Request, res: Response) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }

      const user = await getUserById(req.session.userId);
      if (!user) {
        req.session.destroy(() => {});
        return res.status(401).json({ message: "Not authenticated" });
      }

      return res.json({
        id: user.id,
        name: user.name,
        email: user.email,
      });
    } catch (err) {
      console.error("Me error:", err);
      return res.status(500).json({ message: "Server error" });
    }
  });

  app.post("/api/results", async (req: Request, res: Response) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }
      const { subjectId, topicId, bankIndex, score, total } = req.body;
      if (!subjectId || !topicId || score === undefined || !total) {
        return res.status(400).json({ message: "Missing required fields" });
      }
      const result = await saveExamResult(
        req.session.userId,
        subjectId,
        topicId,
        bankIndex ?? null,
        score,
        total
      );
      return res.status(201).json(result);
    } catch (err) {
      console.error("Save result error:", err);
      return res.status(500).json({ message: "Failed to save result" });
    }
  });

  app.get("/api/stats", async (req: Request, res: Response) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }
      const stats = await getUserStats(req.session.userId);
      return res.json(stats);
    } catch (err) {
      console.error("Stats error:", err);
      return res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  app.get("/api/scores", async (req: Request, res: Response) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }
      const scores = await getRecentScores(req.session.userId);
      return res.json(scores);
    } catch (err) {
      console.error("Scores error:", err);
      return res.status(500).json({ message: "Failed to fetch scores" });
    }
  });

  app.post("/api/suggestions", async (req: Request, res: Response) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }
      const { name, email, suggestion } = req.body;
      if (!name || !email || !suggestion) {
        return res.status(400).json({ message: "All fields are required" });
      }
      const result = await saveSubjectSuggestion(
        req.session.userId,
        name,
        email,
        suggestion
      );
      return res.status(201).json(result);
    } catch (err) {
      console.error("Suggestion error:", err);
      return res.status(500).json({ message: "Failed to save suggestion" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
