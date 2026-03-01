import type { Express, Request, Response } from "express";
import { createServer, type Server } from "node:http";
import { Resend } from "resend";
import {
  createUser,
  getUserByEmail,
  getUserById,
  verifyPassword,
  saveExamResult,
  getUserStats,
  getRecentScores,
  saveSubjectSuggestion,
  getProfileData,
  updatePremiumStatus,
  updateProfileImage,
  getTodayExamCount,
  getTopicPredictions,
  updateDyslexicStatus,
} from "./storage";

const resend = new Resend(process.env.RESEND_API_KEY);

const TESTER_EMAILS = ["ryantrumpeter@icloud.com"];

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
        is_dyslexic: false,
        is_new: true,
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
        is_dyslexic: (user as any).is_dyslexic ?? false,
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
        is_premium: user.is_premium,
        premium_expires_at: user.premium_expires_at,
        is_dyslexic: (user as any).is_dyslexic ?? false,
      });
    } catch (err) {
      console.error("Me error:", err);
      return res.status(500).json({ message: "Server error" });
    }
  });

  app.post("/api/accessibility/dyslexic", async (req: Request, res: Response) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }
      const { isDyslexic } = req.body;
      await updateDyslexicStatus(req.session.userId, !!isDyslexic);
      return res.json({ success: true, is_dyslexic: !!isDyslexic });
    } catch (err) {
      console.error("Dyslexic update error:", err);
      return res.status(500).json({ message: "Failed to update setting" });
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
      const user = await getUserById(req.session.userId);
      if (!user) {
        return res.status(401).json({ message: "User not found" });
      }
      const isTester = TESTER_EMAILS.includes(user.email.toLowerCase());
      if (!user.is_premium && !isTester) {
        if (bankIndex !== null && bankIndex >= 2) {
          return res.status(403).json({ message: "Bank locked — upgrade to access" });
        }
        const todayCount = await getTodayExamCount(req.session.userId);
        if (todayCount >= 5) {
          return res.status(429).json({ message: "Daily exam limit reached" });
        }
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

  app.get("/api/predictions", async (req: Request, res: Response) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }
      const user = await getUserById(req.session.userId);
      const isTester = user && TESTER_EMAILS.includes(user.email.toLowerCase());
      if (!user?.is_premium && !isTester) {
        return res.status(403).json({ message: "Premium feature" });
      }
      const predictions = await getTopicPredictions(req.session.userId);
      return res.json(predictions);
    } catch (err) {
      console.error("Predictions error:", err);
      return res.status(500).json({ message: "Failed to fetch predictions" });
    }
  });

  app.get("/api/exams/today-count", async (req: Request, res: Response) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }
      const count = await getTodayExamCount(req.session.userId);
      const user = await getUserById(req.session.userId);
      const isTester = user && TESTER_EMAILS.includes(user.email.toLowerCase());
      return res.json({
        count,
        isTester: !!isTester,
        isPremium: user?.is_premium ?? false,
      });
    } catch (err) {
      console.error("Today count error:", err);
      return res.status(500).json({ message: "Failed to fetch exam count" });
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

      try {
        await resend.emails.send({
          from: "Revise UK <onboarding@resend.dev>",
          to: "ryantrumpeter@icloud.com",
          subject: "New Subject Suggestion — Revise UK",
          html: `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #0A1628;">New Subject Suggestion</h2>
              <p><strong>From:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Suggestion:</strong></p>
              <div style="background: #F5F5F5; padding: 16px; border-radius: 8px; margin: 8px 0;">
                ${suggestion}
              </div>
              <p style="color: #888; font-size: 12px; margin-top: 24px;">
                Sent from Revise UK app
              </p>
            </div>
          `,
        });
      } catch (emailErr) {
        console.error("Email notification error:", emailErr);
      }

      return res.status(201).json(result);
    } catch (err) {
      console.error("Suggestion error:", err);
      return res.status(500).json({ message: "Failed to save suggestion" });
    }
  });

  app.post("/api/contact", async (req: Request, res: Response) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }
      const { name, email, message } = req.body;
      if (!name || !email || !message) {
        return res.status(400).json({ message: "All fields are required" });
      }

      try {
        await resend.emails.send({
          from: "Revise UK <onboarding@resend.dev>",
          to: "ryantrumpeter@icloud.com",
          subject: "Contact Message — Revise UK",
          html: `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #0A1628;">New Contact Message</h2>
              <p><strong>From:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Message:</strong></p>
              <div style="background: #F5F5F5; padding: 16px; border-radius: 8px; margin: 8px 0;">
                ${message}
              </div>
              <p style="color: #888; font-size: 12px; margin-top: 24px;">
                Sent from Revise UK app
              </p>
            </div>
          `,
        });
      } catch (emailErr) {
        console.error("Contact email error:", emailErr);
        return res.status(500).json({ message: "Failed to send message" });
      }

      return res.status(200).json({ success: true });
    } catch (err) {
      console.error("Contact error:", err);
      return res.status(500).json({ message: "Failed to send message" });
    }
  });

  app.get("/api/profile", async (req: Request, res: Response) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }
      const profile = await getProfileData(req.session.userId);
      if (!profile) {
        return res.status(404).json({ message: "User not found" });
      }
      return res.json(profile);
    } catch (err) {
      console.error("Profile error:", err);
      return res.status(500).json({ message: "Failed to fetch profile" });
    }
  });

  app.post("/api/profile/image", async (req: Request, res: Response) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }
      const { image } = req.body;
      if (image && image.length > 4 * 1024 * 1024) {
        return res.status(400).json({ message: "Image too large. Please choose a smaller photo." });
      }
      const user = await updateProfileImage(req.session.userId, image || null);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      return res.json({ profile_image: user.profile_image });
    } catch (err) {
      console.error("Profile image error:", err);
      return res.status(500).json({ message: "Failed to update profile image" });
    }
  });

  app.post("/api/premium/activate", async (req: Request, res: Response) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }
      const { durationMonths } = req.body;
      const months = durationMonths || 12;
      const expiresAt = new Date();
      expiresAt.setMonth(expiresAt.getMonth() + months);
      const user = await updatePremiumStatus(req.session.userId, true, expiresAt);
      return res.json(user);
    } catch (err) {
      console.error("Premium activation error:", err);
      return res.status(500).json({ message: "Failed to activate premium" });
    }
  });

  app.post("/api/premium/restore", async (req: Request, res: Response) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }
      const user = await getUserById(req.session.userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      return res.json({
        is_premium: user.is_premium,
        premium_expires_at: user.premium_expires_at,
        restored: user.is_premium,
      });
    } catch (err) {
      console.error("Restore purchases error:", err);
      return res.status(500).json({ message: "Failed to restore purchases" });
    }
  });

  app.get("/privacy-policy", (_req: Request, res: Response) => {
    res.sendFile("privacy-policy.html", { root: "./server/templates" });
  });

  app.get("/terms", (_req: Request, res: Response) => {
    res.sendFile("terms.html", { root: "./server/templates" });
  });

  const httpServer = createServer(app);
  return httpServer;
}
