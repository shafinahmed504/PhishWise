import { Router } from "express";
import { challengesControllers } from "./challenges.controllers";
import auth from "../../middleware/auth";


const router = Router();


router.post("/create-challenge",auth("admin"),challengesControllers.createChallenge)
router.get("/all-challenges",auth("admin","learner"), challengesControllers.getAllChallenges);
router.get("/:id", auth("admin","learner"),challengesControllers.getChallengeById);
router.put("/:id",auth("admin"), challengesControllers.updateChallenge);
router.delete("/:id",auth("admin"), challengesControllers.deleteChallenge);

export const challengesRoutes = router;