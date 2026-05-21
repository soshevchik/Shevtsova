import { Router } from "express";
import { UserController } from "../controllers/user.controller";
import { validateUser } from "../middleware/validate-user.middleware";

const router = Router();
const userController = new UserController();

router.get("/", userController.getAll);
router.get("/:id", userController.getById);
router.post("/", validateUser, userController.create);
router.put("/:id", validateUser, userController.update);
router.patch("/:id", userController.update.bind(userController));
router.delete("/:id", userController.delete);

export default router;