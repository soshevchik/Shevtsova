import express from "express";
import cors from "cors";
import { migrate } from "./db/migrate";
import { errorHandler } from "./middleware/error-handler.middleware";
import { requestLogger } from "./middleware/request-logger.middleware";
import userRoutes from "./routes/user.routes";
import shiftRoutes from "./routes/shift.routes";
import shiftCommentRoutes from "./routes/shift-comment.routes";
import statsRoutes from "./routes/stats.routes";
import demoRoutes from "./routes/demo.routes";

const app = express();

app.disable("x-powered-by");

const allowedOrigins = [
  "http://localhost:5500",
  "http://127.0.0.1:5500",
  "http://localhost:5173",
  "http://127.0.0.1:5173"
];

app.use(requestLogger);

app.use(cors({
  origin: (origin, callback) => {
    if (!origin) {
      callback(null, true);
      return;
    }

    if (allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }

    callback(new Error("CORS: origin is not allowed"));
  },
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Demo-UserId"]
}));

app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "no-referrer");
  next();
});

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    ok: true,
    message: "API works"
  });
});

app.use("/api/v1/users", userRoutes);
app.use("/api/v1/shifts", shiftRoutes);
app.use("/api/v1/shift-comments", shiftCommentRoutes);
app.use("/api/v1/stats", statsRoutes);
app.use("/api/v1/demo", demoRoutes);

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