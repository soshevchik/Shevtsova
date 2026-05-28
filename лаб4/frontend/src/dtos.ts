export interface Shift {
  id: number;
  userId: number;
  date: string;
  time: string;
  status: string;
  comment: string;
  createdAt: string;
}

export interface CreateShiftDto {
  userId: number;
  date: string;
  time: string;
  status: string;
  comment: string;
}

export interface ApiError {
  status: number;
  message: string;
  details?: string;
}