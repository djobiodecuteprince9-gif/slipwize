import express, { Request, Response } from 'express';

import {
  createUser,
  findUserByEmail,
  findUserById,
  comparePassword,
  generateToken,
  verifyToken
} from './auth';

const app = express();
const apiV1 = express.Router();

app.use(express.json()); // ✅ FIX: required for req.body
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
  return res.status(400).json({ error: 'Email and password required' });
}
  try {
    const user = await createUser(email, password);

    const safeUser: SafeUser = {
      id: user.id,
      email: user.email,
      plan: user.plan,
    };

    // ✅ FIX: generate token properly
    const token = generateToken({ id: user.id });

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
  return res.status(400).json({ error: 'Email and password required' });
}
  const user = await findUserByEmail(email);

  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const isValid = await comparePassword(password, user.password);

  if (!isValid) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const safeUser: SafeUser = {
    id: user.id,
    email: user.email,
    plan: user.plan,
  };

  // ✅ FIX: create token properly
  const token = generateToken({ id: user.id });

  res.json({
    token,
    user: safeUser,
  });
});

/* ---------------- ME ---------------- */
apiV1.get('/auth/me', async (req: Request, res: Response) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'No token' });
  }

  try {
    const decoded = verifyToken(token) as { id: string };

    const user = await findUserById(decoded.id);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const safeUser: SafeUser = {
      id: user.id,
      email: user.email,
      plan: user.plan,
    };

    res.json(safeUser);
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
});
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});