import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { CreateUserDto } from './dto/create-user.dto';
import { User, UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private userModel: Model<UserDocument>,
  ) {}

  async getUsers() {
    return this.userModel.find();
  }

  async create(dto: CreateUserDto) {
    const user = new this.userModel(dto);
    return {
      message: `User with ${user.name} created successfully`,
      user: await user.save(),
    };
  }
}
