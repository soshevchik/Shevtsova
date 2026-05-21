import { ShiftStatus, ShiftTimeSlot } from "../models/shift.model";

export interface CreateShiftDto {
  date: string;
  timeSlot: ShiftTimeSlot;
  userName: string;
  comment?: string;
  status: ShiftStatus;
}

export interface UpdateShiftDto {
  date?: string;
  timeSlot?: ShiftTimeSlot;
  userName?: string;
  comment?: string;
  status?: ShiftStatus;
}