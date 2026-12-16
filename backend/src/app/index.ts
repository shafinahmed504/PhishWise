import { Router } from "express";
import { authRoutes } from "../modules/auth/auth.routes";
import { userRoutes } from "../modules/users/users.routes";
import { challengesRoutes } from "../modules/challenges/challenges.routes";

const router=Router();

router.use("/auth",authRoutes)
router.use("/users",userRoutes)
router.use("/challenges",challengesRoutes)










export const IndexRoutes=router