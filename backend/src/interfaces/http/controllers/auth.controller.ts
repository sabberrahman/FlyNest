import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../../../application/services/auth.service';
import { RegisterUserDto, LoginUserDto } from '../../../application/dtos';
import { validate } from 'class-validator';
import { plainToClass } from 'class-transformer';
import { BadRequestError } from '../../../core/errors';

const authService = new AuthService();

export class AuthController {
  async register(req: Request, res: Response, next: NextFunction) {
    try {
      const dto = plainToClass(RegisterUserDto, req.body);
      const errors = await validate(dto);

      if (errors.length > 0) {
        throw new BadRequestError(Object.values(errors[0].constraints || {}).join(', '));
      }

      const result = await authService.register(dto);
      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  }

  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const dto = plainToClass(LoginUserDto, req.body);
      const errors = await validate(dto);

      if (errors.length > 0) {
        throw new BadRequestError(Object.values(errors[0].constraints || {}).join(', '));
      }

      const result = await authService.login(dto);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }
}
