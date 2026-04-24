import { ObjectType, Field, ID, Int } from '@nestjs/graphql';
import { User } from '../../user/entities/user.entity';
import { Skill } from '../../skill/entities/skill.entity';

@ObjectType()
export class Cv {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;

  // Int is used for whole numbers in GraphQL
  @Field(() => Int)
  age: number;

  @Field()
  job: string;

  ownerId: string;


  skillIds?: string[];


  @Field(() => User, { nullable: true })
  owner?: User;

  @Field(() => [Skill], { nullable: true })
  skills?: Skill[];
}