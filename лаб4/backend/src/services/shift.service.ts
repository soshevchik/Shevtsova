import { AppError } from "../errors/app-error";
import { CreateShiftDto, UpdateShiftDto } from "../dtos/shift.dto";
import { Shift } from "../models/shift.model";
import { getUserById } from "../repositories/user.repository";
import {
  createShift,
  deleteShift,
  getAllShifts,
  getShiftById,
  getShiftsWithUsers,
  getShiftStats,
  updateShift
} from "../repositories/shift.repository";

export class ShiftService {
  async getAll(query: any): Promise<Shift[]> {
    return getAllShifts(query);
  }

  async getWithUsers(): Promise<any[]> {
    return getShiftsWithUsers();
  }

  async getStats(): Promise<any[]> {
    return getShiftStats();
  }

  async getById(id: string): Promise<Shift | undefined> {
    return getShiftById(id);
  }

  async create(dto: CreateShiftDto): Promise<Shift | undefined> {
    const user = await getUserById(String(dto.userId));

    if (!user) {
      throw new AppError(400, "VALIDATION_ERROR", "User with this id does not exist");
    }

    return createShift(
      dto.userId,
      dto.date,
      dto.time,
      dto.status,
      dto.comment ?? ""
    );
  }

  async update(id: string, dto: UpdateShiftDto): Promise<Shift | null> {
    const current = await getShiftById(id);

    if (!current) {
      return null;
    }

    const userId = dto.userId ?? current.userId;
    const user = await getUserById(String(userId));

    if (!user) {
      throw new AppError(400, "VALIDATION_ERROR", "User with this id does not exist");
    }

    return updateShift(
      id,
      userId,
      dto.date ?? current.date,
      dto.time ?? current.time,
      dto.status ?? current.status,
      dto.comment ?? current.comment ?? ""
    );
  }

  async delete(id: string): Promise<boolean> {
    return deleteShift(id);
  }
}