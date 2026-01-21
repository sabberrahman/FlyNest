import { db } from '../../infrastructure/database/db';
import { classes, students } from '../../infrastructure/database/schema';
import { eq } from 'drizzle-orm';
import { CreateClassDto, EnrollStudentDto } from '../dtos';
import { NotFoundError, BadRequestError } from '../../core/errors';

export class ClassService {
  async create(dto: CreateClassDto) {
    const [newClass] = await db.insert(classes).values({
      name: dto.name,
      section: dto.section,
    }).returning();

    return newClass;
  }

  async enroll(classId: number, dto: EnrollStudentDto) {
    const classExists = await db.query.classes.findFirst({
      where: eq(classes.id, classId),
    });

    if (!classExists) {
      throw new NotFoundError('Class not found');
    }

    const studentExists = await db.query.students.findFirst({
      where: eq(students.id, dto.studentId),
    });

    if (!studentExists) {
      throw new NotFoundError('Student not found');
    }

    const [updatedStudent] = await db.update(students)
      .set({ classId: classId })
      .where(eq(students.id, dto.studentId))
      .returning();

    return updatedStudent;
  }

  async getStudents(classId: number) {
    const classExists = await db.query.classes.findFirst({
      where: eq(classes.id, classId),
    });

    if (!classExists) {
      throw new NotFoundError('Class not found');
    }

    const classStudents = await db.query.students.findMany({
      where: eq(students.classId, classId),
    });

    return classStudents;
  }
}
