import { Injectable } from '@nestjs/common';
import { users } from '../database/database';
import { User } from './entities/user.entity';

// @Injectable() → Marks this class as a provider that can be injected
@Injectable()
export class UserService {
  // Find a user by their ID
  findById(id: string): User | undefined {
    return users.find((user) => user.id === id) as User | undefined;
  }

  // Find all users
  findAll(): User[] {
    return users as User[];
}
}