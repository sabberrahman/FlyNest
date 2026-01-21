"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentController = void 0;
const student_service_1 = require("../../../application/services/student.service");
const dtos_1 = require("../../../application/dtos");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const errors_1 = require("../../../core/errors");
const studentService = new student_service_1.StudentService();
class StudentController {
    async create(req, res, next) {
        try {
            const dto = (0, class_transformer_1.plainToClass)(dtos_1.CreateStudentDto, req.body);
            const errors = await (0, class_validator_1.validate)(dto);
            if (errors.length > 0) {
                throw new errors_1.BadRequestError(Object.values(errors[0].constraints || {}).join(', '));
            }
            const result = await studentService.create(dto);
            res.status(201).json(result);
        }
        catch (error) {
            next(error);
        }
    }
    async findAll(req, res, next) {
        try {
            const page = Number(req.query.page) || 1;
            const limit = Number(req.query.limit) || 10;
            const result = await studentService.findAll(page, limit);
            res.status(200).json(result);
        }
        catch (error) {
            next(error);
        }
    }
    async findOne(req, res, next) {
        try {
            const id = Number(req.params.id);
            const result = await studentService.findOne(id);
            res.status(200).json(result);
        }
        catch (error) {
            next(error);
        }
    }
}
exports.StudentController = StudentController;
