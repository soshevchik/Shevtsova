import { AppError } from "../errors/app-error";
import { Request, Response } from "express";
import { UserService } from "../services/user.service";

const userService = new UserService();

export class UserController {
  getAll(req: Request, res: Response): void {
    const page = Number(req.query.page) || 1;
    const pageSize = Number(req.query.pageSize) || 10;

    const allUsers = userService.getAll();

    const start = (page - 1) * pageSize;
    const end = start + pageSize;

    const items = allUsers.slice(start, end);

    res.status(200).json({
      items,
      total: allUsers.length,
      page,
      pageSize
    });
  }

  getById(req: Request, res: Response): void {
    const user = userService.getById(String(req.params.id));

    if (!user) {
      throw new AppError(404, "NOT_FOUND", "User not found");
    }

    res.status(200).json(user);
  }

  create(req: Request, res: Response): void {
    const user = userService.create(req.body);

    res.status(201).json(user);
  }

  update(req: Request, res: Response): void {
    const user = userService.update(String(req.params.id), req.body);

    if (!user) {
      throw new AppError(404, "NOT_FOUND", "User not found");
    }

    res.status(200).json(user);
  }

  delete(req: Request, res: Response): void {
    const deleted = userService.delete(String(req.params.id));

    if (!deleted) {
      throw new AppError(404, "NOT_FOUND", "User not found");
    }

    res.status(204).send();
  }
}