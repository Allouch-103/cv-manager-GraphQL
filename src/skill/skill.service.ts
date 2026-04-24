import { Injectable } from '@nestjs/common';
import { skills } from '../database/database';
import { Skill } from './entities/skill.entity';

@Injectable()
export class SkillService {
  // Find a skill by ID
  findById(id: string): Skill | undefined {
    return skills.find((skill) => skill.id === id) as Skill | undefined;
  }

  // Find multiple skills by their IDs
  findByIds(ids: string[]): Skill[] {
    return skills.filter((skill) => ids.includes(skill.id)) as Skill[];
  }

  // Find all skills
  findAll(): Skill[] {
    return skills as Skill[];
  }
}