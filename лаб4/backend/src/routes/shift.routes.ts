import { Router } from "express";
import { ShiftController } from "../controllers/shift.controller";
import { validateShift } from "../middleware/validate-shift.middleware";
import { demoAuth } from "../middleware/demo-auth.middleware";

const router = Router();
const shiftController = new ShiftController();

router.get("/", shiftController.getAll.bind(shiftController));

router.get(
  "/with-users",
  shiftController.getWithUsers.bind(shiftController)
);

router.get(
  "/stats",
  shiftController.getStats.bind(shiftController)
);

router.get(
  "/:id",
  demoAuth,
  shiftController.getById.bind(shiftController)
);

router.post(
  "/",
  validateShift,
  shiftController.create.bind(shiftController)
);

router.put(
  "/:id",
  demoAuth,
  validateShift,
  shiftController.update.bind(shiftController)
);

router.patch(
  "/:id",
  demoAuth,
  shiftController.update.bind(shiftController)
);

router.delete(
  "/:id",
  demoAuth,
  shiftController.delete.bind(shiftController)
);

export default router;