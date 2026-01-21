import { Request, Response, NextFunction } from 'express';
import { StudentService } from '../../../application/services/student.service';
import { CreateStudentDto } from '../../../application/dtos';
import { validate } from 'class-validator';
import { plainToClass } from 'class-transformer';
import { BadRequestError } from '../../../core/errors';

const studentService = new StudentService();

export class StudentController {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const dto = plainToClass(CreateStudentDto, req.body);
      const errors = await validate(dto);

      if (errors.length > 0) {
        throw new BadRequestError(Object.values(errors[0].constraints || {}).join(', '));
      }

      const result = await studentService.create(dto);
      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  }

  async findAll(req: Request, res: Response, next: NextFunction) {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 10;
      const result = await studentService.findAll(page, limit);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }

  async findOne(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      const result = await studentService.findOne(id);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }
}
