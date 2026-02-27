import { Pool } from "pg";
import bcrypt from "bcryptjs";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export interface User {
  id: number;
  name: string;
  email: string;
  is_premium: boolean;
  premium_expires_at: Date | null;
  profile_image: string | null;
  created_at: Date;
}

export interface CreateUserInput {
  name: string;
  email: string;
  password: string;
}

export async function createUser(input: CreateUserInput): Promise<User> {
  const passwordHash = await bcrypt.hash(input.password, 12);
  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash)
     VALUES ($1, $2, $3)
     RETURNING id, name, email, is_premium, premium_expires_at, profile_image, created_at`,
    [input.name, input.email.toLowerCase().trim(), passwordHash]
  );
  return result.rows[0];
}

export async function getUserByEmail(
  email: string
): Promise<(User & { password_hash: string }) | null> {
  const result = await pool.query(
    `SELECT id, name, email, password_hash, is_premium, premium_expires_at, profile_image, created_at, is_dyslexic FROM users WHERE email = $1`,
    [email.toLowerCase().trim()]
  );
  return result.rows[0] || null;
}

export async function getUserById(id: number): Promise<User | null> {
  const result = await pool.query(
    `SELECT id, name, email, is_premium, premium_expires_at, profile_image, created_at, is_dyslexic FROM users WHERE id = $1`,
    [id]
  );
  const user = result.rows[0] || null;
  if (user && user.is_premium && user.premium_expires_at) {
    if (new Date(user.premium_expires_at) < new Date()) {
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

export async function updatePremiumStatus(userId: number, isPremium: boolean, expiresAt: Date | null): Promise<User | null> {
  const result = await pool.query(
    `UPDATE users SET is_premium = $2, premium_expires_at = $3 WHERE id = $1
     RETURNING id, name, email, is_premium, premium_expires_at, profile_image, created_at`,
    [userId, isPremium, expiresAt]
  );
  return result.rows[0] || null;
}

export async function updateDyslexicStatus(
  userId: number,
  isDyslexic: boolean
): Promise<void> {
  await pool.query(
    "UPDATE users SET is_dyslexic = $1 WHERE id = $2",
    [isDyslexic, userId]
  );
}

export async function updateProfileImage(userId: number, imageData: string | null): Promise<User | null> {
  const result = await pool.query(
    `UPDATE users SET profile_image = $2 WHERE id = $1
     RETURNING id, name, email, is_premium, premium_expires_at, profile_image, created_at`,
    [userId, imageData]
  );
  return result.rows[0] || null;
}

export interface ProfileData {
  user: User;
  stats: UserStats;
  examsTaken: number;
  bestScore: number;
  recentExams: ExamResult[];
}

export async function getProfileData(userId: number): Promise<ProfileData | null> {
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
    recentExams: recentResult.rows,
  };
}

export async function verifyPassword(
  plaintext: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(plaintext, hash);
}

export interface ExamResult {
  id: number;
  user_id: number;
  subject_id: string;
  topic_id: string;
  bank_index: number | null;
  score: number;
  total: number;
  completed_at: Date;
}

export interface UserStats {
  currentStreak: number;
  totalQuestions: number;
  accuracy: number;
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

export interface TopicPrediction {
  topicId: string;
  subjectId: string;
  averageScore: number;
  examsTaken: number;
  predictedGrade: string;
  trend: "improving" | "declining" | "stable";
}

export async function getTopicPredictions(userId: number): Promise<TopicPrediction[]> {
  const result = await pool.query(
    `SELECT subject_id, topic_id, score, total, completed_at
     FROM exam_results
     WHERE user_id = $1
     ORDER BY completed_at ASC`,
    [userId]
  );

  const grouped: Record<string, { score: number; total: number; completed_at: string }[]> = {};
  for (const row of result.rows) {
    const key = `${row.subject_id}:${row.topic_id}`;
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(row);
  }

  const predictions: TopicPrediction[] = [];
  for (const [key, exams] of Object.entries(grouped)) {
    const [subjectId, topicId] = key.split(":");
    const percentages = exams.map((e) => (e.score / e.total) * 100);
    const avg = percentages.reduce((a, b) => a + b, 0) / percentages.length;

    let trend: "improving" | "declining" | "stable" = "stable";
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
      trend,
    });
  }

  return predictions;
}

export async function getTodayExamCount(userId: number): Promise<number> {
  const result = await pool.query(
    `SELECT COUNT(*) AS count FROM exam_results 
     WHERE user_id = $1 AND completed_at >= CURRENT_DATE`,
    [userId]
  );
  return parseInt(result.rows[0].count) || 0;
}

export async function saveExamResult(
  userId: number,
  subjectId: string,
  topicId: string,
  bankIndex: number | null,
  score: number,
  total: number
): Promise<ExamResult> {
  const result = await pool.query(
    `INSERT INTO exam_results (user_id, subject_id, topic_id, bank_index, score, total)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [userId, subjectId, topicId, bankIndex, score, total]
  );
  return result.rows[0];
}

export async function getUserStats(userId: number): Promise<UserStats> {
  const totalsResult = await pool.query(
    `SELECT COALESCE(SUM(total), 0) AS total_questions, COALESCE(SUM(score), 0) AS total_correct
     FROM exam_results WHERE user_id = $1`,
    [userId]
  );
  const totalQuestions = parseInt(totalsResult.rows[0].total_questions);
  const totalCorrect = parseInt(totalsResult.rows[0].total_correct);
  const accuracy = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  const streakResult = await pool.query(
    `SELECT DISTINCT DATE(completed_at AT TIME ZONE 'UTC') AS exam_date
     FROM exam_results WHERE user_id = $1
     ORDER BY exam_date DESC`,
    [userId]
  );

  let currentStreak = 0;
  if (streakResult.rows.length > 0) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dates = streakResult.rows.map((r: { exam_date: string }) => {
      const d = new Date(r.exam_date);
      d.setHours(0, 0, 0, 0);
      return d.getTime();
    });

    const todayTime = today.getTime();
    const dayMs = 86400000;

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

export interface RecentScore {
  subject_id: string;
  topic_id: string;
  bank_index: number | null;
  score: number;
  total: number;
  percentage: number;
  completed_at: string;
}

export async function getRecentScores(userId: number): Promise<RecentScore[]> {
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

export interface SubjectSuggestion {
  id: number;
  user_id: number;
  name: string;
  email: string;
  suggestion: string;
  created_at: Date;
}

export async function saveSubjectSuggestion(
  userId: number,
  name: string,
  email: string,
  suggestion: string
): Promise<SubjectSuggestion> {
  const result = await pool.query(
    `INSERT INTO subject_suggestions (user_id, name, email, suggestion)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [userId, name, email, suggestion]
  );
  return result.rows[0];
}

export { pool };
