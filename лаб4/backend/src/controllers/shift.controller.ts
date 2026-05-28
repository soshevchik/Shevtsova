import { AppError } from "../errors/app-error";
import { Request, Response } from "express";
import { ShiftService } from "../services/shift.service";
import { RequestWithUser } from "../middleware/demo-auth.middleware";

const shiftService = new ShiftService();

export class ShiftController {
  async getAll(req: Request, res: Response): Promise<void> {
    const shifts = await shiftService.getAll(req.query);

    res.status(200).json({
      data: shifts,
      meta: {
        count: shifts.length
      }
    });
  }

  async getWithUsers(req: Request, res: Response): Promise<void> {
    const shifts = await shiftService.getWithUsers();

    res.status(200).json({
      items: shifts
    });
  }

  async getStats(req: Request, res: Response): Promise<void> {
    const stats = await shiftService.getStats();

    res.status(200).json({
      items: stats
    });
  }

  async getById(req: RequestWithUser, res: Response): Promise<void> {
    const shift = await shiftService.getById(String(req.params.id));

    if (!shift) {
      throw new AppError(404, "NOT_FOUND", "Shift not found");
    }

    if (shift.userId !== req.user?.id) {
      throw new AppError(404, "NOT_FOUND", "Shift not found");
    }

    res.status(200).json(shift);
  }

  async create(req: Request, res: Response): Promise<void> {
    const shift = await shiftService.create(req.body);

    res.status(201).json(shift);
  }

  async update(req: RequestWithUser, res: Response): Promise<void> {
    const oldShift = await shiftService.getById(String(req.params.id));

    if (!oldShift) {
      throw new AppError(404, "NOT_FOUND", "Shift not found");
    }

    if (oldShift.userId !== req.user?.id) {
      throw new AppError(404, "NOT_FOUND", "Shift not found");
    }

    const shift = await shiftService.update(
      String(req.params.id),
      req.body
    );

    if (!shift) {
      throw new AppError(404, "NOT_FOUND", "Shift not found");
    }

    res.status(200).json(shift);
  }

  async delete(req: RequestWithUser, res: Response): Promise<void> {
    const oldShift = await shiftService.getById(String(req.params.id));

    if (!oldShift) {
      throw new AppError(404, "NOT_FOUND", "Shift not found");
    }

    if (oldShift.userId !== req.user?.id) {
      throw new AppError(404, "NOT_FOUND", "Shift not found");
    }

    const deleted = await shiftService.delete(String(req.params.id));

    if (!deleted) {
      throw new AppError(404, "NOT_FOUND", "Shift not found");
    }

    res.status(204).send();
  }
}