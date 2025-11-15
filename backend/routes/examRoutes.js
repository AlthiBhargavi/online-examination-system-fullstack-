import express from "express";
import { getExams, getExamById, submitExam } from "../controllers/examController.js";

const router = express.Router();

router.get("/", getExams);
router.get("/:id", getExamById);
router.post("/submit", submitExam);

export default router;
