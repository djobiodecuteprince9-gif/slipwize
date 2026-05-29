import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { db } from './db.js';
import { randomUUID } from 'crypto';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

/* ---------------- PASSWORD ---------------- */

export const hashPassword = async (password: string) => {
  return await bcrypt.hash(password, 10);
};

export const comparePassword = async (password: string, hash: string) => {
  return await bcrypt.compare(password, hash);
};

/* ---------------- TOKEN ---------------- */

export type TokenUser = {
  id: string;
};

export const generateToken = (user: TokenUser) => {
  return jwt.sign(
    { id: user.id },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, JWT_SECRET) as TokenUser;
};

/* ---------------- USERS ---------------- */

type DBUser = {
  id: string;
  email: string;
  password: string;
  plan: string;
  created_at: string;
};

export const createUser = async (email: string, password: string) => {
  const id = randomUUID();
  const hashedPassword = await hashPassword(password);
  const created_at = new Date().toISOString();
  const plan = 'free';

  db.run(
    'INSERT INTO users (id, email, password, plan, created_at) VALUES (?, ?, ?, ?, ?)',
    [id, email, hashedPassword, plan, created_at]
  );

  return { id, email, plan };
};

export const findUserByEmail = (email: string): DBUser | undefined => {
  const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
  stmt.bind([email]);
  
  let result: DBUser | undefined;
  if (stmt.step()) {
    const raw = stmt.getAsObject();
    result = {
      id: raw.id as string,
      email: raw.email as string,
      password: raw.password as string,
      plan: raw.plan as string,
      created_at: raw.created_at as string,
    };
  }
  
  stmt.free();
  return result;
};

export const findUserById = (id: string): DBUser | undefined => {
  const stmt = db.prepare('SELECT * FROM users WHERE id = ?');
  stmt.bind([id]);
  
  let result: DBUser | undefined;
  if (stmt.step()) {
    const raw = stmt.getAsObject();
    result = {
      id: raw.id as string,
      email: raw.email as string,
      password: raw.password as string,
      plan: raw.plan as string,
      created_at: raw.created_at as string,
    };
  }
  
  stmt.free();
  return result;
};