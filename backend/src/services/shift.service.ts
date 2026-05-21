import { CreateShiftDto, UpdateShiftDto } from "../dtos/shift.dto";
import { Shift } from "../models/shift.model";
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

    return updateShift(
      id,
      dto.userId ?? current.userId,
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