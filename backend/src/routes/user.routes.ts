import { Router } from "express";
import { UserController } from "../controllers/user.controller";
import { validateUser } from "../middleware/validate-user.middleware";

const router = Router();
const userController = new UserController();

router.get("/", userController.getAll.bind(userController));
router.get("/:id", userController.getById.bind(userController));
router.post("/", validateUser, userController.create.bind(userController));
router.put("/:id", validateUser, userController.update.bind(userController));
router.patch("/:id", userController.update.bind(userController));
router.delete("/:id", userController.delete.bind(userController));

export default router;