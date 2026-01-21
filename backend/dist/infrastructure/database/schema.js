"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.studentsRelations = exports.classesRelations = exports.students = exports.classes = exports.users = exports.roleEnum = void 0;
const pg_core_1 = require("drizzle-orm/pg-core");
const drizzle_orm_1 = require("drizzle-orm");
exports.roleEnum = (0, pg_core_1.pgEnum)("role", ["admin", "teacher", "student"]);
exports.users = (0, pg_core_1.pgTable)("users", {
    id: (0, pg_core_1.serial)("id").primaryKey(),
    name: (0, pg_core_1.text)("name").notNull(),
    email: (0, pg_core_1.text)("email").notNull().unique(),
    passwordHash: (0, pg_core_1.text)("password_hash").notNull(),
    role: (0, exports.roleEnum)("role").notNull().default("student"),
    createdAt: (0, pg_core_1.timestamp)("created_at").defaultNow(),
}, (table) => {
    return {
        emailIdx: (0, pg_core_1.index)("email_idx").on(table.email),
    };
});
exports.classes = (0, pg_core_1.pgTable)("classes", {
    id: (0, pg_core_1.serial)("id").primaryKey(),
    name: (0, pg_core_1.text)("name").notNull(),
    section: (0, pg_core_1.text)("section").notNull(),
    createdAt: (0, pg_core_1.timestamp)("created_at").defaultNow(),
});
exports.students = (0, pg_core_1.pgTable)("students", {
    id: (0, pg_core_1.serial)("id").primaryKey(),
    name: (0, pg_core_1.text)("name").notNull(),
    age: (0, pg_core_1.integer)("age").notNull(),
    classId: (0, pg_core_1.integer)("class_id").references(() => exports.classes.id),
    createdAt: (0, pg_core_1.timestamp)("created_at").defaultNow(),
});
exports.classesRelations = (0, drizzle_orm_1.relations)(exports.classes, ({ many }) => ({
    students: many(exports.students),
}));
exports.studentsRelations = (0, drizzle_orm_1.relations)(exports.students, ({ one }) => ({
    class: one(exports.classes, {
        fields: [exports.students.classId],
        references: [exports.classes.id],
    }),
}));
