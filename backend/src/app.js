import express from "express";
import cors from "cors";
import profileRoutes from "./routes/profile.routes.js";
import permissionsRoutes from "./routes/permissions.routes.js";
import ordersRoutes from "./routes/orders.routes.js";
import errorHandler from "./middleware/error.middleware.js";
import { requestLogger } from "./middleware/requestLogger.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(requestLogger);

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/profile", profileRoutes);
app.use("/api/permissions", permissionsRoutes);
app.use("/api/orders", ordersRoutes);
app.use(errorHandler);

export default app;
