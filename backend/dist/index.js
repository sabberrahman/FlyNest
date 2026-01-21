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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const swagger_1 = require("./config/swagger");
const dotenv = __importStar(require("dotenv"));
dotenv.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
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
const auth_controller_1 = require("./interfaces/http/controllers/auth.controller");
const authController = new auth_controller_1.AuthController();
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
const student_controller_1 = require("./interfaces/http/controllers/student.controller");
const auth_middleware_1 = require("./interfaces/http/middlewares/auth.middleware");
const user_1 = require("./domain/user");
const studentController = new student_controller_1.StudentController();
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
app.post('/students', auth_middleware_1.authenticate, (0, auth_middleware_1.authorize)([user_1.UserRole.ADMIN]), studentController.create);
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
app.get('/students', auth_middleware_1.authenticate, (0, auth_middleware_1.authorize)([user_1.UserRole.ADMIN, user_1.UserRole.TEACHER]), studentController.findAll);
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
app.get('/students/:id', auth_middleware_1.authenticate, (0, auth_middleware_1.authorize)([user_1.UserRole.ADMIN, user_1.UserRole.TEACHER]), studentController.findOne);
const class_controller_1 = require("./interfaces/http/controllers/class.controller");
const classController = new class_controller_1.ClassController();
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
app.post('/classes', auth_middleware_1.authenticate, (0, auth_middleware_1.authorize)([user_1.UserRole.ADMIN]), classController.create);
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
app.post('/classes/:id/enroll', auth_middleware_1.authenticate, (0, auth_middleware_1.authorize)([user_1.UserRole.ADMIN, user_1.UserRole.TEACHER]), classController.enroll);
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
app.get('/classes/:id/students', auth_middleware_1.authenticate, (0, auth_middleware_1.authorize)([user_1.UserRole.ADMIN, user_1.UserRole.TEACHER]), classController.getStudents);
// Swagger Documentation
app.use('/api-docs', swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swagger_1.specs));
app.get('/', (req, res) => {
    res.send('School Management API is running');
});
// Global Error Handler
app.use((err, req, res, next) => {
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
