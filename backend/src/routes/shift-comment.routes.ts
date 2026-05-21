import { Router } from "express";
import { ShiftCommentController } from "../controllers/shift-comment.controller";

const router = Router();
const shiftCommentController = new ShiftCommentController();

router.get(
  "/",
  shiftCommentController.getAll.bind(shiftCommentController)
);

router.get(
  "/:id",
  shiftCommentController.getById.bind(shiftCommentController)
);

router.post(
  "/",
  shiftCommentController.create.bind(shiftCommentController)
);

router.put(
  "/:id",
  shiftCommentController.update.bind(shiftCommentController)
);

router.patch(
  "/:id",
  shiftCommentController.update.bind(shiftCommentController)
);

router.delete(
  "/:id",
  shiftCommentController.delete.bind(shiftCommentController)
);

export default router;