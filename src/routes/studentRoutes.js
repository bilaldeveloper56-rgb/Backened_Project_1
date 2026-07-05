import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import {
  allstudentbybothadmin,
  allstudentbysingleadmin,
  createStudentController,
  deletestudent,
  getsinglestudent,
  searchStudents,
  updatestudent,
} from "../controllers/studentController.js";

const router = Router();

router.post("/createstudent", authMiddleware, createStudentController);
router.get("/allstudent", allstudentbybothadmin);
router.get("/allstudentbycreatedyou", authMiddleware, allstudentbysingleadmin);
router.get("/getsinglestudent/:studentid", getsinglestudent);
router.get("/delete/:deleteid", authMiddleware, deletestudent);
router.post("/update/:updateid", authMiddleware, updatestudent);
router.get("/search", authMiddleware, searchStudents);
export default router;
