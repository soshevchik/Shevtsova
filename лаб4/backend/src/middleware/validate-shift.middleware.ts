import { Request, Response, NextFunction } from "express";

export function validateShift(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const { userId, date, time, status, comment } = req.body;
  const errors = [];

  const allowedStatuses = [
    "planned",
    "completed",
    "cancelled"
  ];

  if (
    userId === undefined ||
    typeof userId !== "number"
  ) {
    errors.push({
      field: "userId",
      message: "UserId is required"
    });
  }

  if (!date || typeof date !== "string") {
    errors.push({
      field: "date",
      message: "Date is required"
    });
  }

  if (!time || typeof time !== "string") {
    errors.push({
      field: "time",
      message: "Time is required"
    });
  }

  if (!status || !allowedStatuses.includes(status)) {
    errors.push({
      field: "status",
      message: "Status must be planned, completed or cancelled"
    });
  }

  if (comment && typeof comment !== "string") {
    errors.push({
      field: "comment",
      message: "Comment must be a string"
    });
  }

  if (errors.length > 0) {
    res.status(400).json({
      error: {
        code: "VALIDATION_ERROR",
        message: "Invalid request body",
        details: errors
      }
    });
    return;
  }

  next();
}