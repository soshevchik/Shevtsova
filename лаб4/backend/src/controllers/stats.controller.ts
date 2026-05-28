import { Request, Response } from "express";
import { StatsService } from "../services/stats.service";

const statsService = new StatsService();

export class StatsController {
  async getSummary(req: Request, res: Response): Promise<void> {
    const stats = await statsService.getSummary();

    res.status(200).json({
      data: stats,
      meta: {
        description: "Aggregated statistics from Users, Shifts and ShiftComments"
      }
    });
  }
}