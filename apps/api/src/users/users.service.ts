import { Injectable } from '@nestjs/common';
import { PublicUser, User } from './user.entity';

@Injectable()
export class UsersService {
  private readonly users: User[] = [];
  private nextId = 1;

  findByEmail(email: string): User | undefined {
    return this.users.find((u) => u.email === email.toLowerCase());
  }

  create(data: Omit<User, 'id' | 'createdAt'>): User {
    const user: User = { ...data, email: data.email.toLowerCase(), id: this.nextId++, createdAt: new Date() };
    this.users.push(user);
    return user;
  }

  toPublic({ passwordHash, ...rest }: User): PublicUser {
    return rest;
  }
}
