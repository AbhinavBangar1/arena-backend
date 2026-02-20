import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import { AppError } from "../utils/error";
import { sendError } from "../utils/response";

export const errorMiddleware = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): Response => {
  if (err instanceof ZodError) {
    return sendError(
      res,
      "Validation failed",
      422,
      err.errors.map((e) => ({
        field: e.path.join("."),
        message: e.message,
      }))
    );
  }

  if (err instanceof AppError) {
    return sendError(res, err.message, err.statusCode);
  }

  if ((err as any).code === "P2002") {
    return sendError(res, "A record with this value already exists", 409);
  }

  if ((err as any).code === "P2025") {
    return sendError(res, "Record not found", 404);
  }

  console.error("Unhandled error:", err);
  return sendError(res, "Internal server error", 500);
};
