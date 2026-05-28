import { Router } from "express";
import { ShiftController } from "../controllers/shift.controller";
import { validateShift } from "../middleware/validate-shift.middleware";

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
  shiftController.getById.bind(shiftController)
);

router.post(
  "/",
  validateShift,
  shiftController.create.bind(shiftController)
);

router.put(
  "/:id",
  validateShift,
  shiftController.update.bind(shiftController)
);

router.patch(
  "/:id",
  shiftController.update.bind(shiftController)
);

router.delete(
  "/:id",
  shiftController.delete.bind(shiftController)
);

export default router;