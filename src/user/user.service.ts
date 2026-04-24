import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { User } from './entities/user.entity';

@Injectable()
export class UserService {
  // Inject PrismaService instead of using fake database
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<User[]> {
    // prisma.user.findMany() = SELECT * FROM users
    return this.prisma.user.findMany();
  }

  async findById(id: string): Promise<User | null> {
    // prisma.user.findUnique() = SELECT * FROM users WHERE id = ?
    return this.prisma.user.findUnique({
      where: { id },
    });
  }
}