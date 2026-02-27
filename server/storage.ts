import { Pool } from "pg";
import bcrypt from "bcryptjs";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export interface User {
  id: number;
  name: string;
  email: string;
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
     RETURNING id, name, email, created_at`,
    [input.name, input.email.toLowerCase().trim(), passwordHash]
  );
  return result.rows[0];
}

export async function getUserByEmail(
  email: string
): Promise<(User & { password_hash: string }) | null> {
  const result = await pool.query(
    `SELECT id, name, email, password_hash, created_at FROM users WHERE email = $1`,
    [email.toLowerCase().trim()]
  );
  return result.rows[0] || null;
}

export async function getUserById(id: number): Promise<User | null> {
  const result = await pool.query(
    `SELECT id, name, email, created_at FROM users WHERE id = $1`,
    [id]
  );
  return result.rows[0] || null;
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
