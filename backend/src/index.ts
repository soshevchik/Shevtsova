import { errorHandler } from "./middleware/error-handler.middleware";
import { requestLogger } from "./middleware/request-logger.middleware";
import userRoutes from "./routes/user.routes";
import shiftRoutes from "./routes/shift.routes";
import express from "express";
import cors from "cors";

const app = express();
app.use(requestLogger);
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    ok: true,
    message: "API works"
  });
});

app.use("/api/users", userRoutes);
app.use("/api/shifts", shiftRoutes);
app.use(errorHandler);
app.listen(3000, () => {
  console.log("Server started on http://localhost:3000");
});