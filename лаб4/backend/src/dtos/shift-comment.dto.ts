export interface CreateShiftCommentDto {
  shiftId: number;
  userId: number;
  comment: string;
}

export interface UpdateShiftCommentDto {
  comment?: string;
}