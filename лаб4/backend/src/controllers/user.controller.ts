import { Request, Response } from "express";
import { UserService } from "../services/user.service";

const userService = new UserService();

export class UserController {
  async getAll(req: Request, res: Response): Promise<void> {
    const users = await userService.getAll();

    res.status(200).json({
      items: users
    });
  }

  async getById(req: Request, res: Response): Promise<void> {
    const user = await userService.getById(String(req.params.id));

    if (!user) {
      res.status(404).json({
        error: {
          code: "NOT_FOUND",
          message: "User not found"
        }
      });
      return;
    }

    res.status(200).json(user);
  }

  async create(req: Request, res: Response): Promise<void> {
    const created = await userService.create(req.body);

    res.status(201).json(created);
  }

  async update(req: Request, res: Response): Promise<void> {
    const updated = await userService.update(
      String(req.params.id),
      req.body
    );

    if (!updated) {
      res.status(404).json({
        error: {
          code: "NOT_FOUND",
          message: "User not found"
        }
      });
      return;
    }

    res.status(200).json(updated);
  }

  async delete(req: Request, res: Response): Promise<void> {
    const deleted = await userService.delete(String(req.params.id));

    if (!deleted) {
      res.status(404).json({
        error: {
          code: "NOT_FOUND",
          message: "User not found"
        }
      });
      return;
    }

    res.status(204).send();
  }
}