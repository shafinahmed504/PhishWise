import { Router } from "express";
import { userControllers } from "./users.controllers";
import auth from "../../middleware/auth";



const router=Router();

// router.get("/",userControllers.getUsers)
// router.get("/:id",userControllers.getUsersById)
// router.delete("/:id",userControllers.deleteUserById)
// router.post("/updateProfile/:id",userControllers.updateProfile)

router.get("/", auth("admin"), userControllers.getUsers)
router.get("/:id", auth("admin","learner"), userControllers.getUsersById)
router.delete("/:id", auth("admin"), userControllers.deleteUserById)
router.post(
  "/updateProfile/:id",
  auth("learner", "admin"),
  userControllers.updateProfile
)








export const userRoutes=router