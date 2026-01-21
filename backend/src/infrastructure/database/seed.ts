import { db } from "./db";
import { users, classes, students, roleEnum } from "./schema";
import * as bcrypt from "bcrypt";

async function seed() {
  console.log("Seeding database...");

  // Create Admin User
  const adminPassword = await bcrypt.hash("admin123", 10);
  await db.insert(users).values({
    name: "Admin User",
    email: "admin@school.com",
    passwordHash: adminPassword,
    role: "admin",
  }).onConflictDoNothing();

  // Create Teacher User
  const teacherPassword = await bcrypt.hash("teacher123", 10);
  await db.insert(users).values({
    name: "Teacher User",
    email: "teacher@school.com",
    passwordHash: teacherPassword,
    role: "teacher",
  }).onConflictDoNothing();

  // Create Class
  const [newClass] = await db.insert(classes).values({
    name: "Class 10",
    section: "A",
  }).returning();

  // Create Student
  if (newClass) {
    await db.insert(students).values({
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
