import { InputType, Field, Int } from '@nestjs/graphql';

// @InputType() → This becomes a GraphQL input type (used in mutations)
@InputType()
export class CreateCvInput {
  @Field()
  name: string;

  @Field(() => Int)
  age: number;

  @Field()
  job: string;

  @Field()
  ownerId: string;

  // [String] means an array of strings
  @Field(() => [String])
  skillIds: string[];
}