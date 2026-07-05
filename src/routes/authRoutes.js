import { Router } from "express";
import { Login, Signup } from "../controllers/authController.js";

const router = Router()

router.post("/register", Signup)
router.post("/login", Login)

export default router