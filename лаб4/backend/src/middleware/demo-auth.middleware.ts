import { NextFunction, Request, Response } from "express";
import { getUserById } from "../repositories/user.repository";

export type RequestWithUser = Request & {
  user?: {
    id: number;
  };
};

export async function demoAuth(
  req: RequestWithUser,
  res: Response,
  next: NextFunction
): Promise<void> {
  const userIdHeader = req.header("X-Demo-UserId");

  if (!userIdHeader) {
    res.status(401).json({
      error: {
        code: "UNAUTHORIZED",
        message: "X-Demo-UserId header is required"
      }
    });
    return;
  }

  const userId = Number(userIdHeader);

  if (!Number.isInteger(userId) || userId <= 0) {
    res.status(401).json({
      error: {
        code: "UNAUTHORIZED",
        message: "Invalid user id"
      }
    });
    return;
  }

  const user = await getUserById(String(userId));

  if (!user) {
    res.status(401).json({
      error: {
        code: "UNAUTHORIZED",
        message: "User not found"
      }
    });
    return;
  }

  req.user = {
    id: userId
  };

  next();
}