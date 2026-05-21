import { User } from "../models/user.model";
import { CreateUserDto, UpdateUserDto } from "../dtos/user.dto";
import {
  createUser,
  deleteUser,
  getAllUsers,
  getUserById,
  updateUser
} from "../repositories/user.repository";

export class UserService {
  async getAll(): Promise<User[]> {
    return getAllUsers();
  }

  async getById(id: string): Promise<User | undefined> {
    return getUserById(id);
  }

  async create(dto: CreateUserDto): Promise<User | undefined> {
    return createUser(dto.email, dto.name);
  }

 async update(id: string, dto: UpdateUserDto): Promise<User | null> {
  return updateUser(
    id,
    dto.email ?? "",
    dto.name ?? ""
  );
}

  async delete(id: string): Promise<boolean> {
    return deleteUser(id);
  }
}