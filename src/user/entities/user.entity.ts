import { ObjectType, Field, ID, registerEnumType } from '@nestjs/graphql';

// Define the Role enum and register it with GraphQL
// An enum is a fixed set of possible values
export enum Role {
  USER = 'USER',
  ADMIN = 'ADMIN',
}


registerEnumType(Role, {
  name: 'Role',
  description: 'The role of the user (USER or ADMIN)',
});

// @ObjectType() → This class becomes a GraphQL Type
@ObjectType()
export class User {

  @Field(() => ID)
  id: string;

  @Field()
  name: string;

  @Field()
  email: string;

  @Field(() => Role)
  role: Role;
}