import { Router } from "express";
import { arenaController } from "./arena.controller";
import { validate } from "../../middlewares/validate.middleware";
import { authenticate } from "../../middlewares/auth.middleware";
import { createArenaSchema, listArenasSchema, arenaIdSchema } from "./arena.schema";

const router = Router();

router.post(
  "/",
  authenticate,
  validate(createArenaSchema),
  arenaController.createArena
);


router.get(
  "/",
  validate(listArenasSchema, "query"),
  arenaController.listArenas
);


router.get(
  "/:id",
  validate(arenaIdSchema, "params"),
  arenaController.getArenaById
);

router.post(
  "/:id/join",
  authenticate,
  validate(arenaIdSchema, "params"),
  arenaController.joinArena
);

export default router;
