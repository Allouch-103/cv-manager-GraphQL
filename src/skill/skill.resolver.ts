import { Resolver, Query } from '@nestjs/graphql';
import { Skill } from './entities/skill.entity';
import { SkillService } from './skill.service';

@Resolver(() => Skill)
export class SkillResolver {
  constructor(private readonly skillService: SkillService) {}

  @Query(() => [Skill], { name: 'skills' })
  findAll(): Skill[] {
    return this.skillService.findAll();
  }
}