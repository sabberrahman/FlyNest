import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import { db } from '../../infrastructure/database/db';
import { users } from '../../infrastructure/database/schema';
import { eq } from 'drizzle-orm';
import { RegisterUserDto, LoginUserDto } from '../dtos';
import { AppError, BadRequestError, UnauthorizedError } from '../../core/errors';
import { UserRole } from '../../domain/user';

export class AuthService {
  async register(dto: RegisterUserDto) {
    const existingUser = await db.query.users.findFirst({
      where: eq(users.email, dto.email),
    });

    if (existingUser) {
      throw new BadRequestError('User with this email already exists');
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);

    const [newUser] = await db.insert(users).values({
      name: dto.name,
      email: dto.email,
      passwordHash,
      role: dto.role || UserRole.STUDENT,
    }).returning();

    return this.generateToken(newUser);
  }

  async login(dto: LoginUserDto) {
    const user = await db.query.users.findFirst({
      where: eq(users.email, dto.email),
    });

    if (!user) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const isPasswordValid = await bcrypt.compare(dto.password, user.passwordHash);

    if (!isPasswordValid) {
      throw new UnauthorizedError('Invalid email or password');
    }

    return this.generateToken(user);
  }

  private generateToken(user: typeof users.$inferSelect) {
    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    const accessToken = jwt.sign(payload, process.env.JWT_SECRET!, { expiresIn: '15m' });
    const refreshToken = jwt.sign(payload, process.env.JWT_SECRET!, { expiresIn: '7d' });

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      accessToken,
      refreshToken,
    };
  }
}
