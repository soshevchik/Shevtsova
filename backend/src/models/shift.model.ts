export type ShiftTimeSlot = "Morning" | "Day" | "Evening";
export type ShiftStatus = "New" | "InProgress" | "Done";

export interface Shift {
  id: string;
  date: string;
  timeSlot: ShiftTimeSlot;
  userName: string;
  comment?: string;
  status: ShiftStatus;
}