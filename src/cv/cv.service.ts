import { Injectable, NotFoundException } from '@nestjs/common';
import { cvs } from '../database/database';
import { Cv } from './entities/cv.entity';
import { CreateCvInput } from './dto/create-cv.input';
import { UpdateCvInput } from './dto/update-cv.input';
import { UserService } from '../user/user.service';
import { SkillService } from '../skill/skill.service';

@Injectable()
export class CvService {
  // Dependency Injection: NestJS automatically provides UserService and SkillService
  constructor(
    private readonly userService: UserService,
    private readonly skillService: SkillService,
  ) {}

  // Get all CVs
  findAll(): Cv[] {
    return cvs as Cv[];
  }

  // Get one CV by ID
  findOne(id: string): Cv {
    const cv = cvs.find((cv) => cv.id === id);
    // If CV doesn't exist, throw an error
    if (!cv) {
      throw new NotFoundException(`CV with id ${id} not found`);
    }
    return cv as Cv;
  }

  // Create a new CV
  create(createCvInput: CreateCvInput): Cv {
    // VALIDATION: Check if the owner (user) exists
    const owner = this.userService.findById(createCvInput.ownerId);
    if (!owner) {
      throw new NotFoundException(
        `User with id ${createCvInput.ownerId} not found`,
      );
    }

    // VALIDATION: Check if all skills exist
    for (const skillId of createCvInput.skillIds) {
      const skill = this.skillService.findById(skillId);
      if (!skill) {
        throw new NotFoundException(`Skill with id ${skillId} not found`);
      }
    }

    // Generate a simple ID (in real apps, database generates this)
    const newCv: Cv = {
      id: String(cvs.length + 1),
      name: createCvInput.name,
      age: createCvInput.age,
      job: createCvInput.job,
      ownerId: createCvInput.ownerId,
      skillIds: createCvInput.skillIds,
    };

    // Add to our "database"
    cvs.push(newCv as any);
    return newCv;
  }

  // Update an existing CV
  update(updateCvInput: UpdateCvInput): Cv {
    const index = cvs.findIndex((cv) => cv.id === updateCvInput.id);
    if (index === -1) {
      throw new NotFoundException(`CV with id ${updateCvInput.id} not found`);
    }

    // VALIDATION: Check new ownerId if provided
    if (updateCvInput.ownerId) {
      const owner = this.userService.findById(updateCvInput.ownerId);
      if (!owner) {
        throw new NotFoundException(
          `User with id ${updateCvInput.ownerId} not found`,
        );
      }
    }

    // VALIDATION: Check new skillIds if provided
    if (updateCvInput.skillIds) {
      for (const skillId of updateCvInput.skillIds) {
        const skill = this.skillService.findById(skillId);
        if (!skill) {
          throw new NotFoundException(`Skill with id ${skillId} not found`);
        }
      }
    }

    // Spread operator: merge existing CV data with updated fields
    // {...existing, ...updates} means: take all existing fields, override with new values
    const updatedCv = {
      ...cvs[index],
      ...updateCvInput,
    };

    cvs[index] = updatedCv;
    return updatedCv as Cv;
  }

  // Delete a CV
  remove(id: string): Cv {
    const index = cvs.findIndex((cv) => cv.id === id);
    if (index === -1) {
      throw new NotFoundException(`CV with id ${id} not found`);
    }

    // Remove from array and return the deleted CV
    const [deletedCv] = cvs.splice(index, 1);
    return deletedCv as Cv;
  }
}