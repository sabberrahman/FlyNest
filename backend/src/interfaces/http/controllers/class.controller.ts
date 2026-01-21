import { Request, Response, NextFunction } from 'express';
import { ClassService } from '../../../application/services/class.service';
import { CreateClassDto, EnrollStudentDto } from '../../../application/dtos';
import { validate } from 'class-validator';
import { plainToClass } from 'class-transformer';
import { BadRequestError } from '../../../core/errors';

const classService = new ClassService();

export class ClassController {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const dto = plainToClass(CreateClassDto, req.body);
      const errors = await validate(dto);

      if (errors.length > 0) {
        throw new BadRequestError(Object.values(errors[0].constraints || {}).join(', '));
      }

      const result = await classService.create(dto);
      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  }

  async enroll(req: Request, res: Response, next: NextFunction) {
    try {
      const classId = Number(req.params.id);
      const dto = plainToClass(EnrollStudentDto, req.body);
      const errors = await validate(dto);

      if (errors.length > 0) {
        throw new BadRequestError(Object.values(errors[0].constraints || {}).join(', '));
      }

      const result = await classService.enroll(classId, dto);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }

  async getStudents(req: Request, res: Response, next: NextFunction) {
    try {
      const classId = Number(req.params.id);
      const result = await classService.getStudents(classId);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }
}
