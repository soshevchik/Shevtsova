import { Request, Response } from "express";
import { AppError } from "../errors/app-error";
import { ShiftCommentService } from "../services/shift-comment.service";

const shiftCommentService = new ShiftCommentService();

export class ShiftCommentController {
  async getAll(req: Request, res: Response): Promise<void> {
    const comments = await shiftCommentService.getAll();

    res.status(200).json({
      data: comments,
      meta: {
        count: comments.length
      }
    });
  }

  async getById(req: Request, res: Response): Promise<void> {
    const comment = await shiftCommentService.getById(String(req.params.id));

    if (!comment) {
      throw new AppError(404, "NOT_FOUND", "Shift comment not found");
    }

    res.status(200).json({
      data: comment
    });
  }

  async create(req: Request, res: Response): Promise<void> {
    const comment = await shiftCommentService.create(req.body);

    res.status(201).json({
      data: comment
    });
  }

  async update(req: Request, res: Response): Promise<void> {
    const comment = await shiftCommentService.update(
      String(req.params.id),
      req.body
    );

    if (!comment) {
      throw new AppError(404, "NOT_FOUND", "Shift comment not found");
    }

    res.status(200).json({
      data: comment
    });
  }

  async delete(req: Request, res: Response): Promise<void> {
    const deleted = await shiftCommentService.delete(String(req.params.id));

    if (!deleted) {
      throw new AppError(404, "NOT_FOUND", "Shift comment not found");
    }

    res.status(204).send();
  }
}