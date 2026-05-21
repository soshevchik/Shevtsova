import { AppError } from "../errors/app-error";
import { Request, Response } from "express";
import { ShiftService } from "../services/shift.service";

const shiftService = new ShiftService();

export class ShiftController {
  getAll(req: Request, res: Response): void {
    res.status(200).json({
      items: shiftService.getAll()
    });
  }

  getById(req: Request, res: Response): void {
    const shift = shiftService.getById(String(req.params.id));

    if (!shift) {
      throw new AppError(404, "NOT_FOUND", "Shift not found");
    }

    res.status(200).json(shift);
  }

  create(req: Request, res: Response): void {
    const shift = shiftService.create(req.body);

    res.status(201).json(shift);
  }

  update(req: Request, res: Response): void {
    const shift = shiftService.update(String(req.params.id), req.body);

    if (!shift) {
      throw new AppError(404, "NOT_FOUND", "Shift not found");
    }

    res.status(200).json(shift);
  }

  delete(req: Request, res: Response): void {
    const deleted = shiftService.delete(String(req.params.id));

    if (!deleted) {
      throw new AppError(404, "NOT_FOUND", "Shift not found");
    }

    res.status(204).send();
  }
}