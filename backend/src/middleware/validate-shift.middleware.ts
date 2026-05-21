import { Request, Response, NextFunction } from "express";

export function validateShift(req: Request, res: Response, next: NextFunction): void {
  const { date, timeSlot, userName, status, comment } = req.body;
  const errors = [];

  const allowedTimeSlots = ["Morning", "Day", "Evening"];
  const allowedStatuses = ["New", "InProgress", "Done"];

  if (!date || typeof date !== "string") {
    errors.push({
      field: "date",
      message: "Date is required"
    });
  }

  if (!timeSlot || !allowedTimeSlots.includes(timeSlot)) {
    errors.push({
      field: "timeSlot",
      message: "TimeSlot must be Morning, Day or Evening"
    });
  }

  if (!userName || typeof userName !== "string" || userName.trim().length < 2) {
    errors.push({
      field: "userName",
      message: "UserName must be at least 2 characters"
    });
  }

  if (!status || !allowedStatuses.includes(status)) {
    errors.push({
      field: "status",
      message: "Status must be New, InProgress or Done"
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