import { ShiftStatus } from "../models/shift.model";

export interface CreateShiftDto {
  userId: number;
  date: string;
  time: string;
  status: ShiftStatus;
  comment?: string;
}

export interface UpdateShiftDto {
  userId?: number;
  date?: string;
  time?: string;
  status?: ShiftStatus;
  comment?: string;
}