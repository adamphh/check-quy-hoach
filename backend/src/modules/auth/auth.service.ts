import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class AuthService {
  async register(email: string, password: string) {
    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) throw new Error('Email already registered');
    const hash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({ data: { email, passwordHash: hash } });
    return { id: user.id, email: user.email };
  }

  async login(email: string, password: string) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw new Error('Invalid credentials');
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) throw new Error('Invalid credentials');
    const access = jwt.sign({ sub: user.id }, process.env.JWT_SECRET || 'secret', { expiresIn: '15m' });
    const refresh = jwt.sign({ sub: user.id }, process.env.JWT_REFRESH_SECRET || 'refreshsecret', { expiresIn: '7d' });
    return { accessToken: access, refreshToken: refresh };
  }

  async refresh(token: string) {
    try {
      const payload: any = jwt.verify(token, process.env.JWT_REFRESH_SECRET || 'refreshsecret');
      const user = await prisma.user.findUnique({ where: { id: payload.sub } });
      if (!user) throw new Error('User not found');
      const access = jwt.sign({ sub: user.id }, process.env.JWT_SECRET || 'secret', { expiresIn: '15m' });
      return { accessToken: access };
    } catch (e) {
      throw new Error('Invalid refresh token');
    }
  }

  logout(_token: string) {
    // In a full implementation, revoke refresh tokens (store in DB/redis)
    return true;
  }
}
