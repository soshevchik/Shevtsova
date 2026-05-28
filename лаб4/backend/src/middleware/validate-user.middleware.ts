import { Request, Response, NextFunction } from "express";

export function validateUser(req: Request, res: Response, next: NextFunction): void {
  const { name, email } = req.body;
  const errors = [];

  if (!name || typeof name !== "string" || name.trim().length < 2) {
    errors.push({
      field: "name",
      message: "Name must be at least 2 characters"
    });
  }

  if (!email || typeof email !== "string" || !email.includes("@")) {
    errors.push({
      field: "email",
      message: "Email must be valid"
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