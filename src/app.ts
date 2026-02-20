import express, { Application, Request, Response } from "express";
import "dotenv/config";

import userRoutes from "./modules/user/user.routes";
import arenaRoutes from "./modules/arena/arena.routes";
import { errorMiddleware } from "./middlewares/error.middleware";
import { sendSuccess, sendError } from "./utils/response";

const app: Application = express();


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.get("/health", (_req: Request, res: Response) => {
  sendSuccess(res, "Arena API is up and running", {
    status: "healthy",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV ?? "development",
  });
});


app.use("/api/users", userRoutes);
app.use("/api/arenas", arenaRoutes);


app.use((req: Request, res: Response) => {
  sendError(res, `Route ${req.method} ${req.originalUrl} not found`, 404);
});

//Error Handler
app.use(errorMiddleware);

export default app;
