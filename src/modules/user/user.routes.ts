import { Router } from "express";
import { userController } from "./user.controller";
import { validate } from "../../middlewares/validate.middleware";
import { authenticate } from "../../middlewares/auth.middleware";
import { registerSchema, loginSchema } from "./user.schema";

const router = Router();


router.post(
  "/register",
  validate(registerSchema),
  userController.register
);


router.post(
  "/login",
  validate(loginSchema),
  userController.login
);

router.get(
  "/profile",
  authenticate,
  userController.getProfile
);

export default router;
