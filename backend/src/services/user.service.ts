import { v4 as uuidv4 } from "uuid";
import { users } from "../repositories/user.repository";
import { User } from "../models/user.model";
import { CreateUserDto, UpdateUserDto } from "../dtos/user.dto";

export class UserService {
  getAll(): User[] {
    return users;
  }

  getById(id: string): User | undefined {
    return users.find(user => user.id === id);
  }

  create(dto: CreateUserDto): User {
    const newUser: User = {
      id: uuidv4(),
      ...dto
    };

    users.push(newUser);

    return newUser;
  }

  update(id: string, dto: UpdateUserDto): User | null {
    const user = users.find(user => user.id === id);

    if (!user) {
      return null;
    }

    Object.assign(user, dto);

    return user;
  }

  delete(id: string): boolean {
    const index = users.findIndex(user => user.id === id);

    if (index === -1) {
      return false;
    }

    users.splice(index, 1);

    return true;
  }
}