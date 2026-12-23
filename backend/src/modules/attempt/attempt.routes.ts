import { Router } from "express";
import { attemptControllers } from "./attempt.controllers";
import auth from "../../middleware/auth";




const router = Router();



router.post("/challenge/:id", auth("learner","admin") ,attemptControllers.createAttempt);

router.get("/", attemptControllers.getAttempts);

router.get("/:id", attemptControllers.getAttemptById);

router.get("/user/:userId", attemptControllers.getAttemptsByUserId);





export const attemptRoutes= router;