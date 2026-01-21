"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const auth_service_1 = require("../../../application/services/auth.service");
const dtos_1 = require("../../../application/dtos");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const errors_1 = require("../../../core/errors");
const authService = new auth_service_1.AuthService();
class AuthController {
    async register(req, res, next) {
        try {
            const dto = (0, class_transformer_1.plainToClass)(dtos_1.RegisterUserDto, req.body);
            const errors = await (0, class_validator_1.validate)(dto);
            if (errors.length > 0) {
                throw new errors_1.BadRequestError(Object.values(errors[0].constraints || {}).join(', '));
            }
            const result = await authService.register(dto);
            res.status(201).json(result);
        }
        catch (error) {
            next(error);
        }
    }
    async login(req, res, next) {
        try {
            const dto = (0, class_transformer_1.plainToClass)(dtos_1.LoginUserDto, req.body);
            const errors = await (0, class_validator_1.validate)(dto);
            if (errors.length > 0) {
                throw new errors_1.BadRequestError(Object.values(errors[0].constraints || {}).join(', '));
            }
            const result = await authService.login(dto);
            res.status(200).json(result);
        }
        catch (error) {
            next(error);
        }
    }
}
exports.AuthController = AuthController;
