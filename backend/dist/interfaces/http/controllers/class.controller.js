"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClassController = void 0;
const class_service_1 = require("../../../application/services/class.service");
const dtos_1 = require("../../../application/dtos");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const errors_1 = require("../../../core/errors");
const classService = new class_service_1.ClassService();
class ClassController {
    async create(req, res, next) {
        try {
            const dto = (0, class_transformer_1.plainToClass)(dtos_1.CreateClassDto, req.body);
            const errors = await (0, class_validator_1.validate)(dto);
            if (errors.length > 0) {
                throw new errors_1.BadRequestError(Object.values(errors[0].constraints || {}).join(', '));
            }
            const result = await classService.create(dto);
            res.status(201).json(result);
        }
        catch (error) {
            next(error);
        }
    }
    async enroll(req, res, next) {
        try {
            const classId = Number(req.params.id);
            const dto = (0, class_transformer_1.plainToClass)(dtos_1.EnrollStudentDto, req.body);
            const errors = await (0, class_validator_1.validate)(dto);
            if (errors.length > 0) {
                throw new errors_1.BadRequestError(Object.values(errors[0].constraints || {}).join(', '));
            }
            const result = await classService.enroll(classId, dto);
            res.status(200).json(result);
        }
        catch (error) {
            next(error);
        }
    }
    async getStudents(req, res, next) {
        try {
            const classId = Number(req.params.id);
            const result = await classService.getStudents(classId);
            res.status(200).json(result);
        }
        catch (error) {
            next(error);
        }
    }
}
exports.ClassController = ClassController;
