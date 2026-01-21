"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const db_1 = require("./db");
const schema_1 = require("./schema");
const bcrypt = __importStar(require("bcrypt"));
async function seed() {
    console.log("Seeding database...");
    // Create Admin User
    const adminPassword = await bcrypt.hash("admin123", 10);
    await db_1.db.insert(schema_1.users).values({
        name: "Admin User",
        email: "admin@school.com",
        passwordHash: adminPassword,
        role: "admin",
    }).onConflictDoNothing();
    // Create Teacher User
    const teacherPassword = await bcrypt.hash("teacher123", 10);
    await db_1.db.insert(schema_1.users).values({
        name: "Teacher User",
        email: "teacher@school.com",
        passwordHash: teacherPassword,
        role: "teacher",
    }).onConflictDoNothing();
    // Create Class
    const [newClass] = await db_1.db.insert(schema_1.classes).values({
        name: "Class 10",
        section: "A",
    }).returning();
    // Create Student
    if (newClass) {
        await db_1.db.insert(schema_1.students).values({
            name: "John Doe",
            age: 15,
            classId: newClass.id,
        });
    }
    console.log("Database seeded successfully!");
    process.exit(0);
}
seed().catch((err) => {
    console.error("Seeding failed:", err);
    process.exit(1);
});
