import { db } from '../../infrastructure/database/db';
import { students } from '../../infrastructure/database/schema';
import { eq, sql } from 'drizzle-orm';
import { CreateStudentDto } from '../dtos';
import { NotFoundError } from '../../core/errors';

export class StudentService {
  async create(dto: CreateStudentDto) {
    const [newStudent] = await db.insert(students).values({
      name: dto.name,
      age: dto.age,
      classId: dto.classId,
    }).returning();

    return newStudent;
  }

  async findAll(page: number = 1, limit: number = 10) {
    const offset = (page - 1) * limit;

    const data = await db.query.students.findMany({
      limit: limit,
      offset: offset,
      with: {
        class: true,
      },
    });

    const [{ count }] = await db.select({ count: sql<number>`count(*)` }).from(students);

    return {
      data,
      meta: {
        total: Number(count),
        page,
        limit,
        totalPages: Math.ceil(Number(count) / limit),
      },
    };
  }

  async findOne(id: number) {
    const student = await db.query.students.findFirst({
      where: eq(students.id, id),
      with: {
        class: true,
      },
    });

    if (!student) {
      throw new NotFoundError('Student not found');
    }

    return student;
  }
}
