"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server/index.ts
var import_express = __toESM(require("express"));
var import_express_session = __toESM(require("express-session"));
var import_connect_pg_simple = __toESM(require("connect-pg-simple"));

// server/routes.ts
var import_node_http = require("node:http");
var import_resend = require("resend");

// server/storage.ts
var import_pg = require("pg");
var import_bcryptjs = __toESM(require("bcryptjs"));
var pool = new import_pg.Pool({ connectionString: process.env.DATABASE_URL });
async function createUser(input) {
  const passwordHash = await import_bcryptjs.default.hash(input.password, 12);
  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash)
     VALUES ($1, $2, $3)
     RETURNING id, name, email, is_premium, premium_expires_at, profile_image, created_at`,
    [input.name, input.email.toLowerCase().trim(), passwordHash]
  );
  return result.rows[0];
}
async function getUserByEmail(email) {
  const result = await pool.query(
    `SELECT id, name, email, password_hash, is_premium, premium_expires_at, profile_image, created_at, is_dyslexic FROM users WHERE email = $1`,
    [email.toLowerCase().trim()]
  );
  return result.rows[0] || null;
}
async function getUserById(id) {
  const result = await pool.query(
    `SELECT id, name, email, is_premium, premium_expires_at, profile_image, created_at, is_dyslexic FROM users WHERE id = $1`,
    [id]
  );
  const user = result.rows[0] || null;
  if (user && user.is_premium && user.premium_expires_at) {
    if (new Date(user.premium_expires_at) < /* @__PURE__ */ new Date()) {
      await pool.query(
        `UPDATE users SET is_premium = FALSE, premium_expires_at = NULL WHERE id = $1`,
        [id]
      );
      user.is_premium = false;
      user.premium_expires_at = null;
    }
  }
  return user;
}
async function updatePremiumStatus(userId, isPremium, expiresAt) {
  const result = await pool.query(
    `UPDATE users SET is_premium = $2, premium_expires_at = $3 WHERE id = $1
     RETURNING id, name, email, is_premium, premium_expires_at, profile_image, created_at`,
    [userId, isPremium, expiresAt]
  );
  return result.rows[0] || null;
}
async function updateDyslexicStatus(userId, isDyslexic) {
  await pool.query(
    "UPDATE users SET is_dyslexic = $1 WHERE id = $2",
    [isDyslexic, userId]
  );
}
async function updateProfileImage(userId, imageData) {
  const result = await pool.query(
    `UPDATE users SET profile_image = $2 WHERE id = $1
     RETURNING id, name, email, is_premium, premium_expires_at, profile_image, created_at`,
    [userId, imageData]
  );
  return result.rows[0] || null;
}
async function getProfileData(userId) {
  const user = await getUserById(userId);
  if (!user) return null;
  const stats = await getUserStats(userId);
  const countResult = await pool.query(
    `SELECT COUNT(*) AS count FROM exam_results WHERE user_id = $1`,
    [userId]
  );
  const examsTaken = parseInt(countResult.rows[0].count);
  const bestResult = await pool.query(
    `SELECT COALESCE(MAX(ROUND((score::numeric / total) * 100)), 0) AS best
     FROM exam_results WHERE user_id = $1`,
    [userId]
  );
  const bestScore = parseInt(bestResult.rows[0].best) || 0;
  const recentResult = await pool.query(
    `SELECT * FROM exam_results WHERE user_id = $1
     ORDER BY completed_at DESC LIMIT 10`,
    [userId]
  );
  return {
    user,
    stats,
    examsTaken,
    bestScore,
    recentExams: recentResult.rows
  };
}
async function verifyPassword(plaintext, hash) {
  return import_bcryptjs.default.compare(plaintext, hash);
}
async function initPremiumColumns() {
  await pool.query(`
    ALTER TABLE users ADD COLUMN IF NOT EXISTS is_premium BOOLEAN NOT NULL DEFAULT FALSE;
    ALTER TABLE users ADD COLUMN IF NOT EXISTS premium_expires_at TIMESTAMPTZ;
    ALTER TABLE users ADD COLUMN IF NOT EXISTS profile_image TEXT;
    ALTER TABLE users ADD COLUMN IF NOT EXISTS is_dyslexic BOOLEAN NOT NULL DEFAULT FALSE;
  `);
}
initPremiumColumns().catch(console.error);
async function initExamResultsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS exam_results (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id),
      subject_id TEXT NOT NULL,
      topic_id TEXT NOT NULL,
      bank_index INTEGER,
      score INTEGER NOT NULL,
      total INTEGER NOT NULL,
      completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
}
initExamResultsTable().catch(console.error);
async function getTopicPredictions(userId) {
  const result = await pool.query(
    `SELECT subject_id, topic_id, score, total, completed_at
     FROM exam_results
     WHERE user_id = $1
     ORDER BY completed_at ASC`,
    [userId]
  );
  const grouped = {};
  for (const row of result.rows) {
    const key = `${row.subject_id}:${row.topic_id}`;
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(row);
  }
  const predictions = [];
  for (const [key, exams] of Object.entries(grouped)) {
    const [subjectId, topicId] = key.split(":");
    const percentages = exams.map((e) => e.score / e.total * 100);
    const avg = percentages.reduce((a, b) => a + b, 0) / percentages.length;
    let trend = "stable";
    if (percentages.length >= 3) {
      const recent = percentages.slice(-3);
      const earlier = percentages.slice(-6, -3);
      if (earlier.length > 0) {
        const recentAvg = recent.reduce((a, b) => a + b, 0) / recent.length;
        const earlierAvg = earlier.reduce((a, b) => a + b, 0) / earlier.length;
        if (recentAvg - earlierAvg > 3) trend = "improving";
        else if (earlierAvg - recentAvg > 3) trend = "declining";
      }
    }
    let predictedGrade = "Fail";
    if (avg >= 90) predictedGrade = "Distinction";
    else if (avg >= 80) predictedGrade = "Merit";
    else if (avg >= 70) predictedGrade = "Pass";
    predictions.push({
      topicId,
      subjectId,
      averageScore: Math.round(avg * 10) / 10,
      examsTaken: exams.length,
      predictedGrade,
      trend
    });
  }
  return predictions;
}
async function getTodayExamCount(userId) {
  const result = await pool.query(
    `SELECT COUNT(*) AS count FROM exam_results 
     WHERE user_id = $1 AND completed_at >= CURRENT_DATE`,
    [userId]
  );
  return parseInt(result.rows[0].count) || 0;
}
async function saveExamResult(userId, subjectId, topicId, bankIndex, score, total) {
  const result = await pool.query(
    `INSERT INTO exam_results (user_id, subject_id, topic_id, bank_index, score, total)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [userId, subjectId, topicId, bankIndex, score, total]
  );
  return result.rows[0];
}
async function getUserStats(userId) {
  const totalsResult = await pool.query(
    `SELECT COALESCE(SUM(total), 0) AS total_questions, COALESCE(SUM(score), 0) AS total_correct
     FROM exam_results WHERE user_id = $1`,
    [userId]
  );
  const totalQuestions = parseInt(totalsResult.rows[0].total_questions);
  const totalCorrect = parseInt(totalsResult.rows[0].total_correct);
  const accuracy = totalQuestions > 0 ? Math.round(totalCorrect / totalQuestions * 100) : 0;
  const streakResult = await pool.query(
    `SELECT DISTINCT DATE(completed_at AT TIME ZONE 'UTC') AS exam_date
     FROM exam_results WHERE user_id = $1
     ORDER BY exam_date DESC`,
    [userId]
  );
  let currentStreak = 0;
  if (streakResult.rows.length > 0) {
    const today = /* @__PURE__ */ new Date();
    today.setHours(0, 0, 0, 0);
    const dates = streakResult.rows.map((r) => {
      const d = new Date(r.exam_date);
      d.setHours(0, 0, 0, 0);
      return d.getTime();
    });
    const todayTime = today.getTime();
    const dayMs = 864e5;
    if (dates[0] === todayTime || dates[0] === todayTime - dayMs) {
      currentStreak = 1;
      for (let i = 1; i < dates.length; i++) {
        if (dates[i] === dates[i - 1] - dayMs) {
          currentStreak++;
        } else {
          break;
        }
      }
    }
  }
  return { currentStreak, totalQuestions, accuracy };
}
async function getRecentScores(userId) {
  const result = await pool.query(
    `SELECT DISTINCT ON (subject_id, topic_id, bank_index)
       subject_id, topic_id, bank_index, score, total,
       ROUND((score::numeric / total) * 100) AS percentage,
       completed_at
     FROM exam_results
     WHERE user_id = $1
     ORDER BY subject_id, topic_id, bank_index, completed_at DESC`,
    [userId]
  );
  return result.rows;
}
async function initSuggestionsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS subject_suggestions (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id),
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      suggestion TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
}
initSuggestionsTable().catch(console.error);
async function saveSubjectSuggestion(userId, name, email, suggestion) {
  const result = await pool.query(
    `INSERT INTO subject_suggestions (user_id, name, email, suggestion)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [userId, name, email, suggestion]
  );
  return result.rows[0];
}

// server/routes.ts
var resend = new import_resend.Resend(process.env.RESEND_API_KEY);
var TESTER_EMAILS = ["ryantrumpeter@icloud.com"];
async function registerRoutes(app2) {
  app2.post("/api/auth/register", async (req, res) => {
    try {
      const { name, email, password } = req.body;
      if (!name || !email || !password) {
        return res.status(400).json({ message: "All fields are required" });
      }
      if (password.length < 6) {
        return res.status(400).json({ message: "Password must be at least 6 characters" });
      }
      const existing = await getUserByEmail(email);
      if (existing) {
        return res.status(409).json({ message: "An account with this email already exists" });
      }
      const user = await createUser({ name, email, password });
      req.session.userId = user.id;
      return res.status(201).json({
        id: user.id,
        name: user.name,
        email: user.email,
        is_dyslexic: false,
        is_new: true
      });
    } catch (err) {
      console.error("Register error:", err);
      return res.status(500).json({ message: "Registration failed" });
    }
  });
  app2.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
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
        is_dyslexic: user.is_dyslexic ?? false
      });
    } catch (err) {
      console.error("Login error:", err);
      return res.status(500).json({ message: "Login failed" });
    }
  });
  app2.post("/api/auth/logout", (req, res) => {
    req.session.destroy(() => {
      res.json({ message: "Logged out" });
    });
  });
  app2.get("/api/auth/me", async (req, res) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }
      const user = await getUserById(req.session.userId);
      if (!user) {
        req.session.destroy(() => {
        });
        return res.status(401).json({ message: "Not authenticated" });
      }
      return res.json({
        id: user.id,
        name: user.name,
        email: user.email,
        is_premium: user.is_premium,
        premium_expires_at: user.premium_expires_at,
        is_dyslexic: user.is_dyslexic ?? false
      });
    } catch (err) {
      console.error("Me error:", err);
      return res.status(500).json({ message: "Server error" });
    }
  });
  app2.post("/api/accessibility/dyslexic", async (req, res) => {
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
  app2.post("/api/results", async (req, res) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }
      const { subjectId, topicId, bankIndex, score, total } = req.body;
      if (!subjectId || !topicId || score === void 0 || !total) {
        return res.status(400).json({ message: "Missing required fields" });
      }
      const user = await getUserById(req.session.userId);
      if (!user) {
        return res.status(401).json({ message: "User not found" });
      }
      const isTester = TESTER_EMAILS.includes(user.email.toLowerCase());
      if (!user.is_premium && !isTester) {
        if (bankIndex !== null && bankIndex >= 2) {
          return res.status(403).json({ message: "Bank locked \u2014 upgrade to access" });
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
  app2.get("/api/stats", async (req, res) => {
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
  app2.get("/api/scores", async (req, res) => {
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
  app2.get("/api/predictions", async (req, res) => {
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
  app2.get("/api/exams/today-count", async (req, res) => {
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
        isPremium: user?.is_premium ?? false
      });
    } catch (err) {
      console.error("Today count error:", err);
      return res.status(500).json({ message: "Failed to fetch exam count" });
    }
  });
  app2.post("/api/suggestions", async (req, res) => {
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
          subject: "New Subject Suggestion \u2014 Revise UK",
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
          `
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
  app2.post("/api/contact", async (req, res) => {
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
          subject: "Contact Message \u2014 Revise UK",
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
          `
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
  app2.get("/api/profile", async (req, res) => {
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
  app2.post("/api/profile/image", async (req, res) => {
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
  app2.post("/api/premium/activate", async (req, res) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }
      const { durationMonths } = req.body;
      const months = durationMonths || 12;
      const expiresAt = /* @__PURE__ */ new Date();
      expiresAt.setMonth(expiresAt.getMonth() + months);
      const user = await updatePremiumStatus(req.session.userId, true, expiresAt);
      return res.json(user);
    } catch (err) {
      console.error("Premium activation error:", err);
      return res.status(500).json({ message: "Failed to activate premium" });
    }
  });
  app2.post("/api/premium/restore", async (req, res) => {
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
        restored: user.is_premium
      });
    } catch (err) {
      console.error("Restore purchases error:", err);
      return res.status(500).json({ message: "Failed to restore purchases" });
    }
  });
  app2.get("/privacy-policy", (_req, res) => {
    res.sendFile("privacy-policy.html", { root: "./server/templates" });
  });
  app2.get("/terms", (_req, res) => {
    res.sendFile("terms.html", { root: "./server/templates" });
  });
  const httpServer = (0, import_node_http.createServer)(app2);
  return httpServer;
}

// server/index.ts
var fs = __toESM(require("fs"));
var path = __toESM(require("path"));
var app = (0, import_express.default)();
var log = console.log;
var PgSession = (0, import_connect_pg_simple.default)(import_express_session.default);
function setupCors(app2) {
  app2.use((req, res, next) => {
    const origins = /* @__PURE__ */ new Set();
    if (process.env.REPLIT_DEV_DOMAIN) {
      origins.add(`https://${process.env.REPLIT_DEV_DOMAIN}`);
    }
    if (process.env.REPLIT_DOMAINS) {
      process.env.REPLIT_DOMAINS.split(",").forEach((d) => {
        origins.add(`https://${d.trim()}`);
      });
    }
    const origin = req.header("origin");
    const isLocalhost = origin?.startsWith("http://localhost:") || origin?.startsWith("http://127.0.0.1:");
    if (origin && (origins.has(origin) || isLocalhost)) {
      res.header("Access-Control-Allow-Origin", origin);
      res.header(
        "Access-Control-Allow-Methods",
        "GET, POST, PUT, DELETE, OPTIONS"
      );
      res.header("Access-Control-Allow-Headers", "Content-Type");
      res.header("Access-Control-Allow-Credentials", "true");
    }
    if (req.method === "OPTIONS") {
      return res.sendStatus(200);
    }
    next();
  });
}
function setupBodyParsing(app2) {
  app2.use(
    import_express.default.json({
      limit: "5mb",
      verify: (req, _res, buf) => {
        req.rawBody = buf;
      }
    })
  );
  app2.use(import_express.default.urlencoded({ extended: false }));
}
function setupSession(app2) {
  const isProduction = process.env.NODE_ENV === "production";
  if (isProduction) {
    app2.set("trust proxy", 1);
  }
  app2.use(
    (0, import_express_session.default)({
      store: new PgSession({
        pool,
        tableName: "session",
        createTableIfMissing: false
      }),
      secret: process.env.SESSION_SECRET || "revise-uk-secret",
      resave: false,
      saveUninitialized: false,
      cookie: {
        secure: isProduction,
        httpOnly: true,
        maxAge: 30 * 24 * 60 * 60 * 1e3,
        sameSite: isProduction ? "none" : "lax"
      }
    })
  );
}
function setupRequestLogging(app2) {
  app2.use((req, res, next) => {
    const start = Date.now();
    const path2 = req.path;
    let capturedJsonResponse = void 0;
    const originalResJson = res.json;
    res.json = function(bodyJson, ...args) {
      capturedJsonResponse = bodyJson;
      return originalResJson.apply(res, [bodyJson, ...args]);
    };
    res.on("finish", () => {
      if (!path2.startsWith("/api")) return;
      const duration = Date.now() - start;
      let logLine = `${req.method} ${path2} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    });
    next();
  });
}
function getAppName() {
  try {
    const appJsonPath = path.resolve(process.cwd(), "app.json");
    const appJsonContent = fs.readFileSync(appJsonPath, "utf-8");
    const appJson = JSON.parse(appJsonContent);
    return appJson.expo?.name || "App Landing Page";
  } catch {
    return "App Landing Page";
  }
}
function serveExpoManifest(platform, res) {
  const manifestPath = path.resolve(
    process.cwd(),
    "static-build",
    platform,
    "manifest.json"
  );
  if (!fs.existsSync(manifestPath)) {
    return res.status(404).json({ error: `Manifest not found for platform: ${platform}` });
  }
  res.setHeader("expo-protocol-version", "1");
  res.setHeader("expo-sfv-version", "0");
  res.setHeader("content-type", "application/json");
  const manifest = fs.readFileSync(manifestPath, "utf-8");
  res.send(manifest);
}
function serveLandingPage({
  req,
  res,
  landingPageTemplate,
  appName
}) {
  const forwardedProto = req.header("x-forwarded-proto");
  const protocol = forwardedProto || req.protocol || "https";
  const forwardedHost = req.header("x-forwarded-host");
  const host = forwardedHost || req.get("host");
  const baseUrl = `${protocol}://${host}`;
  const expsUrl = `${host}`;
  const html = landingPageTemplate.replace(/BASE_URL_PLACEHOLDER/g, baseUrl).replace(/EXPS_URL_PLACEHOLDER/g, expsUrl).replace(/APP_NAME_PLACEHOLDER/g, appName);
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.status(200).send(html);
}
function configureExpoAndLanding(app2) {
  const templatePath = path.resolve(
    process.cwd(),
    "server",
    "templates",
    "landing-page.html"
  );
  const landingPageTemplate = fs.readFileSync(templatePath, "utf-8");
  const appName = getAppName();
  app2.use((req, res, next) => {
    if (req.path.startsWith("/api")) return next();
    if (req.path !== "/" && req.path !== "/manifest") return next();
    const platform = req.header("expo-platform");
    if (platform && (platform === "ios" || platform === "android")) {
      return serveExpoManifest(platform, res);
    }
    if (req.path === "/") {
      return serveLandingPage({ req, res, landingPageTemplate, appName });
    }
    next();
  });
  app2.use("/assets", import_express.default.static(path.resolve(process.cwd(), "assets")));
  app2.use(import_express.default.static(path.resolve(process.cwd(), "static-build")));
}
function setupErrorHandler(app2) {
  app2.use((err, _req, res, next) => {
    const error = err;
    const status = error.status || error.statusCode || 500;
    const message = error.message || "Internal Server Error";
    console.error("Internal Server Error:", err);
    if (res.headersSent) return next(err);
    return res.status(status).json({ message });
  });
}
(async () => {
  setupCors(app);
  setupBodyParsing(app);
  setupSession(app);
  setupRequestLogging(app);
  configureExpoAndLanding(app);
  const server = await registerRoutes(app);
  setupErrorHandler(app);
  const port = parseInt(process.env.PORT || "5000", 10);
  server.listen(
    { port, host: "0.0.0.0", reusePort: true },
    () => {
      log(`express server serving on port ${port}`);
    }
  );
})();
