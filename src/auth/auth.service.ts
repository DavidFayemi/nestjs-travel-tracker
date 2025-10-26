/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import bcrypt from 'bcryptjs';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}
  async register(registerDto: RegisterDto) {
    const { email, password } = registerDto;
    const { user } = this.prisma;
    // check if user exists
    const existingUser = await user.findUnique({ where: { email } });
    if (existingUser)
      throw new ConflictException('This email is already in use');
    // hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    // Create new user
    const newUser = await user.create({
      data: {
        email,
        password: hashedPassword,
      },
    });
    // Return exception if create fails
    if (!newUser)
      throw new InternalServerErrorException(
        'Failed to create account, please try again',
      );
    // Return new user excluding password
    const { password: _, ...result } = newUser;
    return result;
  }
  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;
    const { user } = this.prisma;
    const currentUser = await user.findUnique({ where: { email } });
    if (!currentUser) throw new UnauthorizedException('Invalid Credentials');
    const isCorrectPassword = await bcrypt.compare(
      password,
      currentUser.password,
    );
    if (!isCorrectPassword)
      throw new UnauthorizedException('Invalid Credentials');
    const token = this.jwtService.sign({ userId: currentUser.id });
    const { password: _, ...result } = currentUser;
    return { ...result, token };
  }
}
