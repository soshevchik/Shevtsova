import { Router } from "express";
import { StatsController } from "../controllers/stats.controller";

const router = Router();
const statsController = new StatsController();

router.get(
  "/summary",
  statsController.getSummary.bind(statsController)
);

export default router;