import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Skill } from './entities/skill.entity';

@Injectable()
export class SkillService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<Skill[]> {
    return this.prisma.skill.findMany();
  }

  async findById(id: string): Promise<Skill | null> {
    return this.prisma.skill.findUnique({
      where: { id },
    });
  }

  async findByIds(ids: string[]): Promise<Skill[]> {
    // prisma WHERE IN - find all skills whose id is in the array
    return this.prisma.skill.findMany({
      where: {
        id: { in: ids },
      },
    });
  }
}