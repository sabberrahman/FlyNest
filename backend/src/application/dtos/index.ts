import { IsEmail, IsNotEmpty, IsString, MinLength, IsEnum, IsOptional, IsInt, Min } from 'class-validator';
import { UserRole } from '../../domain/user';

export class RegisterUserDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(6)
  password!: string;

  @IsEnum(UserRole)
  @IsOptional()
  role?: UserRole;
}

export class LoginUserDto {
  @IsEmail()
  email!: string;

  @IsString()
  @IsNotEmpty()
  password!: string;
}

export class CreateStudentDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsInt()
  @Min(1)
  age!: number;

  @IsInt()
  @IsOptional()
  classId?: number;
}

export class CreateClassDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsString()
  @IsNotEmpty()
  section!: string;
}

export class EnrollStudentDto {
  @IsInt()
  studentId!: number;
}
