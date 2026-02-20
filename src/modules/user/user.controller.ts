import { Request, Response, NextFunction } from "express";
import { userService } from "./user.service";
import { sendSuccess } from "../../utils/response";
import { RegisterSchema, LoginSchema } from "./user.schema";

export const userController = {
  async register(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const input: RegisterSchema = req.body;
      const result = await userService.register(input);
      sendSuccess(res, "Account created successfully", result, 201);
    } catch (error) {
      next(error);
    }
  },

  async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const input: LoginSchema = req.body;
      const result = await userService.login(input);
      sendSuccess(res, "Login successful", result);
    } catch (error) {
      next(error);
    }
  },

  async getProfile(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = req.user!.userId;
      const user = await userService.getProfile(userId);
      sendSuccess(res, "Profile fetched successfully", user);
    } catch (error) {
      next(error);
    }
  },
};
