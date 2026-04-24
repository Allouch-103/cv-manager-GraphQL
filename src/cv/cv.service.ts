import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Cv } from './entities/cv.entity';
import { CreateCvInput } from './dto/create-cv.input';
import { UpdateCvInput } from './dto/update-cv.input';

@Injectable()
export class CvService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<Cv[]> {
    return this.prisma.cv.findMany();
  }

  async findOne(id: string): Promise<Cv> {
    const cv = await this.prisma.cv.findUnique({
      where: { id },
    });

    if (!cv) {
      throw new NotFoundException(`CV with id ${id} not found`);
    }

    return cv;
  }

  async create(createCvInput: CreateCvInput): Promise<Cv> {
    const { ownerId, skillIds, ...cvData } = createCvInput;

    // VALIDATION: check user exists
    const owner = await this.prisma.user.findUnique({
      where: { id: ownerId },
    });
    if (!owner) {
      throw new NotFoundException(`User with id ${ownerId} not found`);
    }

    // VALIDATION: check all skills exist
    const foundSkills = await this.prisma.skill.findMany({
      where: { id: { in: skillIds } },
    });
    if (foundSkills.length !== skillIds.length) {
      throw new NotFoundException('One or more skills not found');
    }

    // Create CV with Prisma
    return this.prisma.cv.create({
      data: {
        ...cvData,
        owner: { connect: { id: ownerId } },
        skills: {
          connect: skillIds.map((id) => ({ id })),
        },
      },
    });
  }

  async update(updateCvInput: UpdateCvInput): Promise<Cv> {
    const { id, ownerId, skillIds, ...cvData } = updateCvInput;

    // Check CV exists
    const existing = await this.prisma.cv.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`CV with id ${id} not found`);
    }

    // Build update data dynamically
    const data: any = { ...cvData };

    if (ownerId) {
      const owner = await this.prisma.user.findUnique({
        where: { id: ownerId },
      });
      if (!owner) {
        throw new NotFoundException(`User with id ${ownerId} not found`);
      }
      data.owner = { connect: { id: ownerId } };
    }

    if (skillIds) {
      const foundSkills = await this.prisma.skill.findMany({
        where: { id: { in: skillIds } },
      });
      if (foundSkills.length !== skillIds.length) {
        throw new NotFoundException('One or more skills not found');
      }
      // set: replaces ALL existing skills with new ones
      data.skills = { set: skillIds.map((id) => ({ id })) };
    }

    return this.prisma.cv.update({
      where: { id },
      data,
    });
  }

  async remove(id: string): Promise<Cv> {
    const existing = await this.prisma.cv.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`CV with id ${id} not found`);
    }

    return this.prisma.cv.delete({
      where: { id },
    });
  }

  // Helper: get owner of a CV (for field resolver)
  async getOwner(ownerId: string) {
    return this.prisma.user.findUnique({ where: { id: ownerId } });
  }

  // Helper: get skills of a CV (for field resolver)
  async getSkills(cvId: string) {
    return this.prisma.skill.findMany({
      where: {
        cvs: { some: { id: cvId } },
      },
    });
  }
}