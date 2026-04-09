import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  private readonly users: string[] = ['Alice', 'Bob', 'Charlie'];

  getUsers() {
    return { users: this.users };
  }

  create(dto: CreateUserDto) {
    this.users.push(dto.name);

    return {
      message: `User ${dto.name} added successfully!`,
    };
  }
}
