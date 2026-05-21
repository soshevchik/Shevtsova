import { Router } from "express";
import { ShiftController } from "../controllers/shift.controller";
import { validateShift } from "../middleware/validate-shift.middleware";

const router = Router();
const shiftController = new ShiftController();

router.get("/", shiftController.getAll);
router.get("/:id", shiftController.getById);
router.post("/", validateShift, shiftController.create);
router.put("/:id", validateShift, shiftController.update);
router.delete("/:id", shiftController.delete);

export default router;