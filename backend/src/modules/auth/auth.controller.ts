import { Router, Request, Response } from 'express';
import { AuthService } from './auth.service';
import { body, validationResult } from 'express-validator';

export const AuthController = Router();
const authService = new AuthService();

AuthController.post('/register',
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { email, password } = req.body;
    try {
      const user = await authService.register(email, password);
      res.json({ id: user.id, email: user.email });
    } catch (e: any) {
      res.status(400).json({ error: e.message });
    }
  }
);

AuthController.post('/login',
  body('email').isEmail(),
  body('password').isString(),
  async (req: Request, res: Response) => {
    const { email, password } = req.body;
    try {
      const tokens = await authService.login(email, password);
      res.json(tokens);
    } catch (e: any) {
      res.status(401).json({ error: e.message });
    }
  }
);

AuthController.post('/refresh', async (req: Request, res: Response) => {
  const { refreshToken } = req.body;
  try {
    const tokens = await authService.refresh(refreshToken);
    res.json(tokens);
  } catch (e: any) {
    res.status(401).json({ error: e.message });
  }
});

AuthController.post('/logout', (req: Request, res: Response) => {
  const { refreshToken } = req.body;
  authService.logout(refreshToken);
  res.json({ ok: true });
});

AuthController.get('/me', async (req: Request, res: Response) => {
  // In scaffold: return token-decoded user via header (Authorization: Bearer <token>)
  res.json({ message: 'Attach JWT authentication to get /me' });
});
