export type ShiftStatus = "planned" | "completed" | "cancelled";

export interface Shift {
  id: number;
  userId: number;
  date: string;
  time: string;
  status: ShiftStatus;
  comment?: string;
  createdAt: string;
}
export interface ShiftComment {
  id: number;
  shiftId: number;
  userId: number;
  comment: string;
  createdAt: string;
}