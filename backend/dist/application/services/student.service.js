"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentService = void 0;
const db_1 = require("../../infrastructure/database/db");
const schema_1 = require("../../infrastructure/database/schema");
const drizzle_orm_1 = require("drizzle-orm");
const errors_1 = require("../../core/errors");
class StudentService {
    async create(dto) {
        const [newStudent] = await db_1.db.insert(schema_1.students).values({
            name: dto.name,
            age: dto.age,
            classId: dto.classId,
        }).returning();
        return newStudent;
    }
    async findAll(page = 1, limit = 10) {
        const offset = (page - 1) * limit;
        const data = await db_1.db.query.students.findMany({
            limit: limit,
            offset: offset,
            with: {
                class: true,
            },
        });
        const [{ count }] = await db_1.db.select({ count: (0, drizzle_orm_1.sql) `count(*)` }).from(schema_1.students);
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
    async findOne(id) {
        const student = await db_1.db.query.students.findFirst({
            where: (0, drizzle_orm_1.eq)(schema_1.students.id, id),
            with: {
                class: true,
            },
        });
        if (!student) {
            throw new errors_1.NotFoundError('Student not found');
        }
        return student;
    }
}
exports.StudentService = StudentService;
