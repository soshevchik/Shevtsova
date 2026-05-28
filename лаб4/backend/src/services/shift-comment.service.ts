import {
  createShiftComment,
  deleteShiftComment,
  getAllShiftComments,
  getShiftCommentById,
  updateShiftComment
} from "../repositories/shift-comment.repository";
import { CreateShiftCommentDto, UpdateShiftCommentDto } from "../dtos/shift-comment.dto";
import { ShiftComment } from "../models/shift-comment.model";

export class ShiftCommentService {
  async getAll(): Promise<ShiftComment[]> {
    return getAllShiftComments();
  }

  async getById(id: string): Promise<ShiftComment | undefined> {
    return getShiftCommentById(id);
  }

  async create(dto: CreateShiftCommentDto): Promise<ShiftComment | undefined> {
    return createShiftComment(dto.shiftId, dto.userId, dto.comment);
  }

  async update(id: string, dto: UpdateShiftCommentDto): Promise<ShiftComment | null> {
    return updateShiftComment(id, dto.comment ?? "");
  }

  async delete(id: string): Promise<boolean> {
    return deleteShiftComment(id);
  }
}