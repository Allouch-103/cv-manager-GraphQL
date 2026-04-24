import { InputType, Field, Int, ID } from '@nestjs/graphql';

// For update, all fields are optional (nullable: true)
// because you might only want to update the name, not everything
@InputType()
export class UpdateCvInput {
  @Field(() => ID)
  id: string;  // Required: we need to know WHICH CV to update

  @Field({ nullable: true })
  name?: string;

  @Field(() => Int, { nullable: true })
  age?: number;

  @Field({ nullable: true })
  job?: string;

  @Field({ nullable: true })
  ownerId?: string;

  @Field(() => [String], { nullable: true })
  skillIds?: string[];
}