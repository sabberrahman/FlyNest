import express from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import { specs } from './config/swagger';
import * as dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

/**
 * @swagger
 * components:
 *   schemas:
 *     RegisterUserDto:
 *       type: object
 *       required:
 *         - name
 *         - email
 *         - password
 *       properties:
 *         name:
 *           type: string
 *         email:
 *           type: string
 *           format: email
 *         password:
 *           type: string
 *           minLength: 6
 *         role:
 *           type: string
 *           enum: [admin, teacher, student]
 *     LoginUserDto:
 *       type: object
 *       required:
 *         - email
 *         - password
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *         password:
 *           type: string
 *     CreateStudentDto:
 *       type: object
 *       required:
 *         - name
 *         - age
 *       properties:
 *         name:
 *           type: string
 *         age:
 *           type: integer
 *           minimum: 1
 *         classId:
 *           type: integer
 *     CreateClassDto:
 *       type: object
 *       required:
 *         - name
 *         - section
 *       properties:
 *         name:
 *           type: string
 *         section:
 *           type: string
 *     EnrollStudentDto:
 *       type: object
 *       required:
 *         - studentId
 *       properties:
 *         studentId:
 *           type: integer
 */

import { AuthController } from './interfaces/http/controllers/auth.controller';

const authController = new AuthController();

// Auth Routes
/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RegisterUserDto'
 *     responses:
 *       201:
 *         description: User registered successfully
 *       400:
 *         description: Bad request
 */
app.post('/auth/register', authController.register);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginUserDto'
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: Unauthorized
 */
app.post('/auth/login', authController.login);

import { StudentController } from './interfaces/http/controllers/student.controller';
import { authenticate, authorize } from './interfaces/http/middlewares/auth.middleware';
import { UserRole } from './domain/user';

const studentController = new StudentController();

// Student Routes
/**
 * @swagger
 * /students:
 *   post:
 *     summary: Create a new student
 *     tags: [Students]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateStudentDto'
 *     responses:
 *       201:
 *         description: Student created successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
app.post('/students', authenticate, authorize([UserRole.ADMIN]), studentController.create);

/**
 * @swagger
 * /students:
 *   get:
 *     summary: List all students
 *     tags: [Students]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Items per page
 *     responses:
 *       200:
 *         description: List of students
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
app.get('/students', authenticate, authorize([UserRole.ADMIN, UserRole.TEACHER]), studentController.findAll);

/**
 * @swagger
 * /students/{id}:
 *   get:
 *     summary: Get student details
 *     tags: [Students]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Student ID
 *     responses:
 *       200:
 *         description: Student details
 *       404:
 *         description: Student not found
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
app.get('/students/:id', authenticate, authorize([UserRole.ADMIN, UserRole.TEACHER]), studentController.findOne);

import { ClassController } from './interfaces/http/controllers/class.controller';

const classController = new ClassController();

// Class Routes
/**
 * @swagger
 * /classes:
 *   post:
 *     summary: Create a new class
 *     tags: [Classes]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateClassDto'
 *     responses:
 *       201:
 *         description: Class created successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
app.post('/classes', authenticate, authorize([UserRole.ADMIN]), classController.create);

/**
 * @swagger
 * /classes/{id}/enroll:
 *   post:
 *     summary: Enroll a student in a class
 *     tags: [Classes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Class ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/EnrollStudentDto'
 *     responses:
 *       200:
 *         description: Student enrolled successfully
 *       404:
 *         description: Class or Student not found
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
app.post('/classes/:id/enroll', authenticate, authorize([UserRole.ADMIN, UserRole.TEACHER]), classController.enroll);

/**
 * @swagger
 * /classes/{id}/students:
 *   get:
 *     summary: Get students of a class
 *     tags: [Classes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Class ID
 *     responses:
 *       200:
 *         description: List of students in the class
 *       404:
 *         description: Class not found
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
app.get('/classes/:id/students', authenticate, authorize([UserRole.ADMIN, UserRole.TEACHER]), classController.getStudents);

// Swagger Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

app.get('/', (req, res) => {
  res.send('School Management API is running');
});

// Global Error Handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(err.statusCode || 500).json({
    status: 'error',
    message: err.message || 'Internal Server Error',
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Swagger docs available at http://localhost:${PORT}/api-docs`);
});
