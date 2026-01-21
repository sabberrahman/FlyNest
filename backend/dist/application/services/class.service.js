"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClassService = void 0;
const db_1 = require("../../infrastructure/database/db");
const schema_1 = require("../../infrastructure/database/schema");
const drizzle_orm_1 = require("drizzle-orm");
const errors_1 = require("../../core/errors");
class ClassService {
    async create(dto) {
        const [newClass] = await db_1.db.insert(schema_1.classes).values({
            name: dto.name,
            section: dto.section,
        }).returning();
        return newClass;
    }
    async enroll(classId, dto) {
        const classExists = await db_1.db.query.classes.findFirst({
            where: (0, drizzle_orm_1.eq)(schema_1.classes.id, classId),
        });
        if (!classExists) {
            throw new errors_1.NotFoundError('Class not found');
        }
        const studentExists = await db_1.db.query.students.findFirst({
            where: (0, drizzle_orm_1.eq)(schema_1.students.id, dto.studentId),
        });
        if (!studentExists) {
            throw new errors_1.NotFoundError('Student not found');
        }
        const [updatedStudent] = await db_1.db.update(schema_1.students)
            .set({ classId: classId })
            .where((0, drizzle_orm_1.eq)(schema_1.students.id, dto.studentId))
            .returning();
        return updatedStudent;
    }
    async getStudents(classId) {
        const classExists = await db_1.db.query.classes.findFirst({
            where: (0, drizzle_orm_1.eq)(schema_1.classes.id, classId),
        });
        if (!classExists) {
            throw new errors_1.NotFoundError('Class not found');
        }
        const classStudents = await db_1.db.query.students.findMany({
            where: (0, drizzle_orm_1.eq)(schema_1.students.classId, classId),
        });
        return classStudents;
    }
}
exports.ClassService = ClassService;
