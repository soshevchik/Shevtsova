CREATE INDEX IF NOT EXISTS idx_shifts_userId ON Shifts(userId);

CREATE INDEX IF NOT EXISTS idx_shifts_status ON Shifts(status);

CREATE INDEX IF NOT EXISTS idx_shift_comments_shiftId ON ShiftComments(shiftId);