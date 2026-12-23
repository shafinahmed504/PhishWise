import { Router } from "express";
import { authRoutes } from "../modules/auth/auth.routes";
import { userRoutes } from "../modules/users/users.routes";
import { challengesRoutes } from "../modules/challenges/challenges.routes";
import { attemptRoutes } from "../modules/attempt/attempt.routes";

const router=Router();

router.use("/auth",authRoutes)
router.use("/users",userRoutes)
router.use("/challenges",challengesRoutes)
router.use("/attempts",attemptRoutes)










export const IndexRoutes=router