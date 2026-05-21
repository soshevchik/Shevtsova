import { errorHandler } from "./middleware/error-handler.middleware";
import { requestLogger } from "./middleware/request-logger.middleware";
import userRoutes from "./routes/user.routes";
import shiftRoutes from "./routes/shift.routes";
import express from "express";
import cors from "cors";
import { migrate } from "./db/migrate";
import shiftCommentRoutes from "./routes/shift-comment.routes";
import demoRoutes from "./routes/demo.routes";
const app = express();

app.use(requestLogger);
app.use(cors());
app.use(express.json());
app.use("/api/demo", demoRoutes);
app.get("/health", (req, res) => {
  res.status(200).json({
    ok: true,
    message: "API works"
  });
});

app.use("/api/users", userRoutes);
app.use("/api/shifts", shiftRoutes);
app.use("/api/shift-comments", shiftCommentRoutes);

app.use(errorHandler);

async function bootstrap() {
  await migrate();

  app.listen(3000, () => {
    console.log("Server started on http://localhost:3000");
  });
}

bootstrap().catch((error) => {
  console.error("Fatal startup error:", error);
  process.exit(1);
});