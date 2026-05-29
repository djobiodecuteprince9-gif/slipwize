import express, { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import axios from 'axios';

import {
  createUser,
  findUserByEmail,
  findUserById,
  comparePassword,
  generateToken,
  verifyToken
} from './auth';

dotenv.config();

const app = express();
const apiV1 = express.Router();

app.use(express.json());
app.use('/api/v1', apiV1);

/* ---------------- TYPES ---------------- */

type SafeUser = {
  id: string;
  email: string;
  plan: string;
};

/* ---------------- SIGNUP ---------------- */

apiV1.post('/auth/signup', async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      error: 'Email and password required'
    });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await createUser(email, hashedPassword);

    const safeUser: SafeUser = {
      id: user.id,
      email: user.email,
      plan: user.plan,
    };

    const token = generateToken({
      id: user.id,
    });

    res.json({
      token,
      user: safeUser,
    });

  } catch (error) {
    res.status(400).json({
      error: 'User creation failed',
    });
  }
});

/* ---------------- LOGIN ---------------- */

apiV1.post('/auth/login', async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      error: 'Email and password required'
    });
  }

  const user = await findUserByEmail(email);

  if (!user) {
    return res.status(401).json({
      error: 'Invalid credentials'
    });
  }

  const isValid = await comparePassword(password, user.password);

  if (!isValid) {
    return res.status(401).json({
      error: 'Invalid credentials'
    });
  }

  const safeUser: SafeUser = {
    id: user.id,
    email: user.email,
    plan: user.plan,
  };

  const token = generateToken({
    id: user.id,
  });

  res.json({
    token,
    user: safeUser,
  });
});

/* ---------------- ME ---------------- */

apiV1.get('/auth/me', async (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({
      error: 'Missing or invalid token'
    });
  }

  const token = authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      error: 'No token'
    });
  }

  try {
    const decoded = verifyToken(token) as {
      id: string;
    };

    const user = await findUserById(decoded.id);

    if (!user) {
      return res.status(404).json({
        error: 'User not found'
      });
    }

    const safeUser: SafeUser = {
      id: user.id,
      email: user.email,
      plan: user.plan,
    };

    res.json(safeUser);

  } catch {
    res.status(401).json({
      error: 'Invalid token'
    });
  }
});

/* ---------------- LIVE MATCHES ---------------- */

apiV1.get('/matches', async (req: Request, res: Response) => {
  try {
    const response = await axios.get(
      'https://api.football-data.org/v4/matches',
      {
        headers: {
          'X-Auth-Token': process.env.FOOTBALL_API_KEY!,
        },
      }
    );

    res.json(response.data.matches);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: 'Failed to fetch matches',
    });
  }
});

/* ---------------- SERVER ---------------- */

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});